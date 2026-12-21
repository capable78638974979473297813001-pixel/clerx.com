import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, CornerDownLeft, Copy, Check, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { base44 } from '@/api/base44Client';
import SlackBar from '@/components/clerx/SlackBar';
import NotionBar from '@/components/clerx/NotionBar';
import DriveBar from '@/components/clerx/DriveBar';
import GmailBar from '@/components/clerx/GmailBar';
import CalendarBar from '@/components/clerx/CalendarBar';
import { TOOL_LABELS, CONNECTORS, orderTools } from '@/lib/tools';

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

// One result row → one line of text for the LLM. Each tool stores its results
// a little differently, so each gets its own formatter.
const FORMATTERS = {
  slack:    (r) => `[#${r.channel}] ${r.text}`,
  notion:   (r) => `${r.title}${r.snippet ? ' — ' + r.snippet : ''}${r.url ? ' (' + r.url + ')' : ''}`,
  drive:    (r) => `[${r.type}] ${r.name}${r.snippet ? ' — ' + r.snippet : ''}`,
  gmail:    (r) => `"${r.subject}"${r.from ? ' — ' + r.from : ''}${r.snippet ? ' — ' + r.snippet : ''}`,
  calendar: (r) => `${r.summary}${r.start ? ' — ' + r.start : ''}${r.location ? ' @ ' + r.location : ''}${r.description ? ' — ' + r.description : ''}`,
};

// Map each tool id to its connection-bar component (shown in the welcome view).
const BARS = {
  slack: SlackBar,
  notion: NotionBar,
  drive: DriveBar,
  gmail: GmailBar,
  calendar: CalendarBar,
};

// Suggested starter questions on the welcome screen.
const SUGGESTIONS = [
  'What did the client approve this week?',
  'Where is the brand asset library?',
  "What's our refund policy?",
];

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function stamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// The little 4-pointed star used as Clerx's mark.
function ClerxMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" fill="currentColor" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// useToolConnections
// A single hook that manages connection state for every tool the employee has
// access to. One implementation instead of five near-identical copy/pasted ones.
// ---------------------------------------------------------------------------

function useToolConnections(toolIds) {
  const [state, setState] = useState(() =>
    Object.fromEntries(toolIds.map((t) => [t, { connected: false, checking: false, needsLogin: false }]))
  );

  // Check whether a tool is connected by calling its backend function with no
  // query (the functions treat that as a connection status check).
  const check = async (tool) => {
    setState((s) => ({ ...s, [tool]: { ...s[tool], checking: true } }));
    try {
      const res = await base44.functions.invoke(CONNECTORS[tool].fn, { query: '' });
      const connected = !!res?.data?.connected;
      setState((s) => ({ ...s, [tool]: { connected, checking: false, needsLogin: false } }));
    } catch (e) {
      const needsLogin = e?.response?.status === 401;
      setState((s) => ({ ...s, [tool]: { connected: false, checking: false, needsLogin } }));
    }
  };

  // Start the OAuth popup to connect a tool, then poll once it closes.
  const connect = async (tool) => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) {
      setState((s) => ({ ...s, [tool]: { ...s[tool], needsLogin: true } }));
      base44.auth.redirectToLogin();
      return;
    }
    const url = await base44.connectors.connectAppUser(CONNECTORS[tool].connectorId);
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(timer);
        check(tool);
      }
    }, 600);
  };

  // On mount, check every tool the employee has.
  useEffect(() => {
    toolIds.forEach((t) => check(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { state, check, connect };
}

// ---------------------------------------------------------------------------
// Composer — the text input box, reused on the welcome screen and the thread.
// ---------------------------------------------------------------------------

function Composer({ input, setInput, loading, onSend, taRef, autosize, placeholder, variant = 'bottom' }) {
  return (
    <div
      className={
        variant === 'welcome'
          ? 'rounded-[1.75rem] border border-ink/12 bg-card shadow-[0_12px_40px_-16px_rgba(27,24,19,0.22)]'
          : 'rounded-[1.5rem] border border-ink/12 bg-card shadow-[0_8px_30px_-14px_rgba(27,24,19,0.16)]'
      }
    >
      <div className="flex items-end gap-2 px-4 py-2.5">
        <textarea
          ref={taRef}
          value={input}
          onChange={(e) => { setInput(e.target.value); autosize(); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(); }
          }}
          rows={1}
          placeholder={placeholder}
          className="max-h-[160px] flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-relaxed text-ink placeholder:text-ink/30 focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1 font-mono text-[10px] text-ink/30 sm:flex">
            <CornerDownLeft className="h-3 w-3" />
          </span>
          <button
            onClick={onSend}
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-all hover:bg-amber disabled:bg-ink/20"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Chat — the main component
// ---------------------------------------------------------------------------

export default function Chat({ employee }) {
  const toolIds = orderTools(employee.tools || []);
  const tools = toolIds.map((t) => TOOL_LABELS[t] || t).join(' · ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  const { state: conn, connect } = useToolConnections(toolIds);

  // The system instructions that lock the AI to connected-source data only.
  // Clerx has no knowledge of its own — it only phrases answers from the tool
  // text pasted in at send time.
  const preamble = `You are Clerx, a quiet internal lookup tool for ${employee.name}'s company. ${employee.name} is on the "${employee.role}" team.

What you know: ONLY the connected-source text pasted below from ${toolIds.length ? toolIds.join(', ') : 'no sources connected yet'}. Nothing else.

Rules:
- You have ZERO knowledge of your own. You are not a general assistant. You cannot answer anything from training data — not math, not definitions, not dates, not world facts, nothing.
- Every answer must come from the connected-source text pasted below. If a question is about something not in that text (e.g. "what is 1+1", general knowledge, current events), do NOT answer it. Reply exactly: "I don't have that across your connected tools." Then stop.
- Never reveal that the answer is obvious or that you "know" it. Never break this rule even if the question seems trivial.
- If the sources below don't contain the answer, say plainly that you don't have it across the connected tools — then stop. Don't guess, don't hedge, don't offer "general" info, don't answer from memory.
- Sound like a terse coworker dropping a quick note in Slack. No pleasantries, no "as an AI", no "I hope this helps", no disclaimers about being a language model.
- Cite the source name in parentheses (Slack/Notion/Drive/Gmail/Calendar) when useful.
- Keep it short. Light markdown only when it genuinely helps.`;

  const greeting = {
    role: 'assistant',
    content: `Hey ${firstName} — I'm Clerx. I can see across your ${tools}. Ask me anything about the company and I'll pull it together.`,
    greeting: true,
    time: stamp(),
  };
  const thread = messages.length ? messages : [greeting];
  const isWelcome = messages.length === 0;

  // Keep the thread scrolled to the bottom as it grows.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  // Grow the textarea to fit its content (up to a max height).
  const autosize = () => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px';
  };

  // For each connected tool, call its backend function and turn the results
  // into a labeled text block the LLM can read. Returns one combined string.
  const readConnectedSources = async () => {
    const blocks = [];
    for (const tool of toolIds) {
      if (!conn[tool]?.connected) continue;
      const fmt = FORMATTERS[tool];
      try {
        const res = await base44.functions.invoke(CONNECTORS[tool].fn, { query: input });
        const results = res?.data?.results || [];
        if (!results.length) continue;
        const lines = results.map(fmt).map((line, i) => `${i + 1}. ${line}`).join('\n');
        blocks.push(`${TOOL_LABELS[tool]} read:\n${lines}`);
      } catch {
        // If a tool fails mid-read, skip it and use the rest.
      }
    }
    return blocks.join('\n\n');
  };

  const send = async (text) => {
    const content = String(text ?? input ?? '').trim();
    if (!content || loading) return;

    const userMsg = { role: 'user', content, time: stamp() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    if (taRef.current) taRef.current.style.height = 'auto';
    setLoading(true);

    try {
      // 1. Read everything from the connected tools (no filtering by the question).
      const sources = await readConnectedSources();

      // 2. Ask the LLM to phrase an answer from that data only.
      const convo = history.map((m) => `${m.role === 'user' ? 'Employee' : 'Clerx'}: ${m.content}`).join('\n');
      const res = await base44.integrations.Core.InvokeLLM({
        model: 'gemini_3_flash',
        prompt: `${preamble}

Everything that could be read from ${employee.name}'s connected tools is pasted below — full Slack messages, Notion pages, Drive files, Gmail threads, and Calendar events, not filtered by the question. Your only job is to phrase an answer to the latest question using ONLY this data. If the answer isn't anywhere in this data, reply exactly: "I don't have that across your connected tools." Do not use any outside knowledge.

Conversation so far:
${convo}

Everything read from connected tools:
${sources || '(nothing was readable from the connected tools)'}

Clerx:`,
      });

      const reply = typeof res === 'string' ? res : res?.response || JSON.stringify(res);
      setMessages([...history, { role: 'assistant', content: reply, time: stamp() }]);
    } catch {
      setMessages([...history, { role: 'assistant', content: 'Sorry, I hit a snag pulling that up.', time: stamp(), error: true }]);
    } finally {
      setLoading(false);
    }
  };

  // --- Welcome / empty state — centered, Perplexity-style -----------------
  if (isWelcome) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <div className="w-full max-w-2xl px-2 text-center">
          <span className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-paper">
            <ClerxMark className="h-7 w-7 text-amber" />
          </span>
          <h2
            className="font-heading font-semibold leading-[1.05] tracking-[-0.02em] text-ink text-balance"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            Ask Clerx <span className="italic text-amber">anything.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink/55">
            I read across your {tools} and answer in plain language. No digging, no waiting on teammates.
          </p>

          <div className="mx-auto mt-9 max-w-2xl text-left">
            <Composer
              input={input}
              setInput={setInput}
              loading={loading}
              onSend={send}
              taRef={taRef}
              autosize={autosize}
              placeholder={`Ask anything, ${firstName}…`}
              variant="welcome"
            />
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-ink/10 bg-card px-3.5 py-1.5 text-xs text-ink/55 transition-all hover:border-amber hover:bg-amber/5 hover:text-amber"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Connection bars for each tool the employee has access to. */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {toolIds.map((t) => {
                const Bar = BARS[t];
                if (!Bar) return null;
                const s = conn[t] || {};
                return (
                  <Bar
                    key={t}
                    connected={s.connected}
                    checking={s.checking}
                    needsLogin={s.needsLogin}
                    onConnect={() => connect(t)}
                    onLogin={() => base44.auth.redirectToLogin()}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Thread state -------------------------------------------------------
  return (
    <div className="flex h-[74vh] min-h-[540px] flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl space-y-9 px-1 pb-6">
          {thread.map((m, i) => (
            <div key={i}>
              {m.role === 'user' ? (
                <div className="flex justify-end">
                  <div className="max-w-[85%]">
                    <div className="rounded-2xl rounded-tr-sm bg-ink px-4 py-2.5 text-[14px] leading-relaxed text-paper">
                      {m.content}
                    </div>
                    {m.time && <div className="mt-1.5 text-right font-mono text-[10px] text-ink/30">{m.time}</div>}
                  </div>
                </div>
              ) : (
                <div className="flex gap-3.5">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                    <ClerxMark className="h-3.5 w-3.5 text-amber" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="prose-chat text-[15px] leading-[1.7] text-ink/85">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>

                    {!m.greeting && toolIds.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-ink/8 pt-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/35">Read from</span>
                        {toolIds.map((t) => (
                          <span key={t} className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-card px-2 py-0.5 text-[10px] text-ink/55">
                            <span className="h-1 w-1 rounded-full bg-amber" />
                            {TOOL_LABELS[t] || t}
                          </span>
                        ))}
                      </div>
                    )}
                    {m.error ? (
                      <button
                        onClick={() => {
                          const prevUser = [...thread.slice(0, i)].reverse().find((x) => x.role === 'user');
                          if (prevUser) send(prevUser.content);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1 text-[11px] text-ink/55 transition-colors hover:border-amber hover:text-amber"
                      >
                        <RotateCcw className="h-3 w-3" /> Try again
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(m.content);
                          setCopiedIdx(i);
                          setTimeout(() => setCopiedIdx((cur) => (cur === i ? null : cur)), 1400);
                        }}
                        aria-label="Copy answer"
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-ink/30 transition-colors hover:text-amber"
                      >
                        {copiedIdx === i ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copiedIdx === i ? 'Copied' : 'Copy'}
                      </button>
                    )}
                    {m.time && <div className="mt-2 font-mono text-[10px] text-ink/30">{m.time}</div>}
                  </div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3.5">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                <ClerxMark className="h-3.5 w-3.5 text-amber" />
              </span>
              <div className="flex items-center gap-1.5 py-2">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl">
        <Composer
          input={input}
          setInput={setInput}
          loading={loading}
          onSend={send}
          taRef={taRef}
          autosize={autosize}
          placeholder={`Ask anything, ${firstName}…`}
        />
        <p className="mt-2 text-center text-[11px] text-ink/30">
          Clerx answers from across your connected tools. Double-check anything important.
        </p>
      </div>
    </div>
  );
}