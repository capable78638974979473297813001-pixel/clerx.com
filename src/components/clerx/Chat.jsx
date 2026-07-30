import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, CornerDownLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { base44 } from '@/api/base44Client';
import SlackBar from '@/components/clerx/SlackBar';
import NotionBar from '@/components/clerx/NotionBar';
import DriveBar from '@/components/clerx/DriveBar';
import GmailBar from '@/components/clerx/GmailBar';
import CalendarBar from '@/components/clerx/CalendarBar';

const TOOL_LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Google Drive', gmail: 'Gmail', calendar: 'Calendar' };

const SUGGESTIONS = [
  'What did the client approve this week?',
  'Where is the brand asset library?',
  "What's our refund policy?",
];

function stamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function ClerxMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" fill="currentColor" />
    </svg>
  );
}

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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-all hover:bg-amber disabled:bg-ink/20"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Chat({ employee }) {
  const toolIds = employee.tools || [];
  const tools = toolIds.map((t) => TOOL_LABELS[t] || t).join(' · ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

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

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  const hasSlack = toolIds.includes('slack');
  const [slackConnected, setSlackConnected] = useState(false);
  const [slackChecking, setSlackChecking] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  const hasNotion = toolIds.includes('notion');
  const [notionConnected, setNotionConnected] = useState(false);
  const [notionChecking, setNotionChecking] = useState(false);
  const [notionNeedsLogin, setNotionNeedsLogin] = useState(false);

  const hasDrive = toolIds.includes('drive');
  const [driveConnected, setDriveConnected] = useState(false);
  const [driveChecking, setDriveChecking] = useState(false);
  const [driveNeedsLogin, setDriveNeedsLogin] = useState(false);

  const hasGmail = toolIds.includes('gmail');
  const [gmailConnected, setGmailConnected] = useState(false);
  const [gmailChecking, setGmailChecking] = useState(false);
  const [gmailNeedsLogin, setGmailNeedsLogin] = useState(false);

  const hasCalendar = toolIds.includes('calendar');
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [calendarChecking, setCalendarChecking] = useState(false);
  const [calendarNeedsLogin, setCalendarNeedsLogin] = useState(false);

  const checkSlack = async () => {
    if (!hasSlack) return;
    setSlackChecking(true);
    try {
      const res = await base44.functions.invoke('slackSearch', { query: '' });
      if (res?.data?.connected) { setSlackConnected(true); setNeedsLogin(false); }
    } catch (e) {
      if (e?.response?.status === 401) setNeedsLogin(true);
      setSlackConnected(false);
    } finally {
      setSlackChecking(false);
    }
  };

  const connectSlack = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setNeedsLogin(true); base44.auth.redirectToLogin(); return; }
    const url = await base44.connectors.connectAppUser('6a6250468e7028d4e3a881a1');
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) { clearInterval(timer); checkSlack(); }
    }, 600);
  };

  const checkNotion = async () => {
    if (!hasNotion) return;
    setNotionChecking(true);
    try {
      const res = await base44.functions.invoke('notionSearch', { query: '' });
      if (res?.data?.connected) { setNotionConnected(true); setNotionNeedsLogin(false); }
    } catch (e) {
      if (e?.response?.status === 401) setNotionNeedsLogin(true);
      setNotionConnected(false);
    } finally {
      setNotionChecking(false);
    }
  };

  const connectNotion = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setNotionNeedsLogin(true); base44.auth.redirectToLogin(); return; }
    const url = await base44.connectors.connectAppUser('6a6361800a193f2bafe7733f');
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) { clearInterval(timer); checkNotion(); }
    }, 600);
  };

  const checkDrive = async () => {
    if (!hasDrive) return;
    setDriveChecking(true);
    try {
      const res = await base44.functions.invoke('driveSearch', { query: '' });
      if (res?.data?.connected) { setDriveConnected(true); setDriveNeedsLogin(false); }
    } catch (e) {
      if (e?.response?.status === 401) setDriveNeedsLogin(true);
      setDriveConnected(false);
    } finally {
      setDriveChecking(false);
    }
  };

  const connectDrive = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setDriveNeedsLogin(true); base44.auth.redirectToLogin(); return; }
    const url = await base44.connectors.connectAppUser('6a66a352287c4a627760b32e');
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) { clearInterval(timer); checkDrive(); }
    }, 600);
  };

  const checkGmail = async () => {
    if (!hasGmail) return;
    setGmailChecking(true);
    try {
      const res = await base44.functions.invoke('gmailSearch', { query: '' });
      if (res?.data?.connected) { setGmailConnected(true); setGmailNeedsLogin(false); }
    } catch (e) {
      if (e?.response?.status === 401) setGmailNeedsLogin(true);
      setGmailConnected(false);
    } finally {
      setGmailChecking(false);
    }
  };

  const connectGmail = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setGmailNeedsLogin(true); base44.auth.redirectToLogin(); return; }
    const url = await base44.connectors.connectAppUser('6a66a4fce914088bfd095f27');
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) { clearInterval(timer); checkGmail(); }
    }, 600);
  };

  const checkCalendar = async () => {
    if (!hasCalendar) return;
    setCalendarChecking(true);
    try {
      const res = await base44.functions.invoke('calendarSearch', { query: '' });
      if (res?.data?.connected) { setCalendarConnected(true); setCalendarNeedsLogin(false); }
    } catch (e) {
      if (e?.response?.status === 401) setCalendarNeedsLogin(true);
      setCalendarConnected(false);
    } finally {
      setCalendarChecking(false);
    }
  };

  const connectCalendar = async () => {
    const authed = await base44.auth.isAuthenticated();
    if (!authed) { setCalendarNeedsLogin(true); base44.auth.redirectToLogin(); return; }
    const url = await base44.connectors.connectAppUser('6a66a4f97fee2afa804aa16e');
    const popup = window.open(url, '_blank');
    const timer = setInterval(() => {
      if (!popup || popup.closed) { clearInterval(timer); checkCalendar(); }
    }, 600);
  };

  useEffect(() => { checkSlack(); checkNotion(); checkDrive(); checkGmail(); checkCalendar(); }, []);

  const greeting = {
    role: 'assistant',
    content: `Hey ${firstName} — I'm Clerx. I can see across your ${tools}. Ask me anything about the company and I'll pull it together.`,
    greeting: true,
    time: stamp(),
  };
  const thread = messages.length ? messages : [greeting];
  const isWelcome = messages.length === 0;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const autosize = () => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px';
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
      let slackBlock = '';
      if (slackConnected) {
        try {
          const sres = await base44.functions.invoke('slackSearch', { query: content });
          const results = sres?.data?.results || [];
          if (results.length) {
            slackBlock = '\n\nSlack messages read:\n' + results.map((m, i) =>
              `${i + 1}. [${m.channelName || m.channel}] ${m.text}${m.permalink ? ' (' + m.permalink + ')' : ''}`
            ).join('\n');
          }
        } catch {}
      }
      let notionBlock = '';
      if (notionConnected) {
        try {
          const nres = await base44.functions.invoke('notionSearch', { query: content });
          const results = nres?.data?.results || [];
          if (results.length) {
            notionBlock = '\n\nNotion pages read:\n' + results.map((p, i) =>
              `${i + 1}. ${p.title}${p.snippet ? ' — ' + p.snippet : ''}${p.url ? ' (' + p.url + ')' : ''}`
            ).join('\n');
          }
        } catch {}
      }
      let driveBlock = '';
      if (driveConnected) {
        try {
          const dres = await base44.functions.invoke('driveSearch', { query: content });
          const results = dres?.data?.results || [];
          if (results.length) {
            driveBlock = '\n\nDrive files read:\n' + results.map((f, i) =>
              `${i + 1}. [${f.type}] ${f.name}${f.snippet ? ' — ' + f.snippet : ''}${f.url ? ' (' + f.url + ')' : ''}`
            ).join('\n');
          }
        } catch {}
      }
      let gmailBlock = '';
      if (gmailConnected) {
        try {
          const gres = await base44.functions.invoke('gmailSearch', { query: content });
          const results = gres?.data?.results || [];
          if (results.length) {
            gmailBlock = '\n\nGmail threads read:\n' + results.map((m, i) =>
              `${i + 1}. "${m.subject}"${m.from ? ' — ' + m.from : ''}${m.snippet ? ' — ' + m.snippet : ''}`
            ).join('\n');
          }
        } catch {}
      }
      let calendarBlock = '';
      if (calendarConnected) {
        try {
          const cres = await base44.functions.invoke('calendarSearch', { query: content });
          const results = cres?.data?.results || [];
          if (results.length) {
            calendarBlock = '\n\nCalendar events read:\n' + results.map((e, i) =>
              `${i + 1}. ${e.summary}${e.start ? ' — ' + e.start : ''}${e.location ? ' @ ' + e.location : ''}${e.description ? ' — ' + e.description : ''}${e.attendees?.length ? ' (' + e.attendees.join(', ') + ')' : ''}`
            ).join('\n');
          }
        } catch {}
      }
      const convo = history.map((m) => `${m.role === 'user' ? 'Employee' : 'Clerx'}: ${m.content}`).join('\n');
      const sources = `${slackBlock}${notionBlock}${driveBlock}${gmailBlock}${calendarBlock}`;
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
      setMessages([...history, { role: 'assistant', content: 'Sorry, I hit a snag pulling that up. Try asking again.', time: stamp() }]);
    } finally {
      setLoading(false);
    }
  };

  // Welcome / empty state — centered, Perplexity-style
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
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {hasSlack && (
                <SlackBar connected={slackConnected} checking={slackChecking} needsLogin={needsLogin} onConnect={connectSlack} onLogin={() => base44.auth.redirectToLogin()} />
              )}
              {hasNotion && (
                <NotionBar connected={notionConnected} checking={notionChecking} needsLogin={notionNeedsLogin} onConnect={connectNotion} onLogin={() => base44.auth.redirectToLogin()} />
              )}
              {hasDrive && (
                <DriveBar connected={driveConnected} checking={driveChecking} needsLogin={driveNeedsLogin} onConnect={connectDrive} onLogin={() => base44.auth.redirectToLogin()} />
              )}
              {hasGmail && (
                <GmailBar connected={gmailConnected} checking={gmailChecking} needsLogin={gmailNeedsLogin} onConnect={connectGmail} onLogin={() => base44.auth.redirectToLogin()} />
              )}
              {hasCalendar && (
                <CalendarBar connected={calendarConnected} checking={calendarChecking} needsLogin={calendarNeedsLogin} onConnect={connectCalendar} onLogin={() => base44.auth.redirectToLogin()} />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Thread state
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