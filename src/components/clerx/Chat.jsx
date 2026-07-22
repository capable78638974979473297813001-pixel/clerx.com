import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, CornerDownLeft, ArrowUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { base44 } from '@/api/base44Client';

const TOOL_LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Google Drive', gmail: 'Gmail' };

const SUGGESTIONS = [
  'What did the client approve this week?',
  'Where is the brand asset library?',
  "What's our refund policy?",
];

function stamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Chat({ employee }) {
  const toolIds = employee.tools || [];
  const tools = toolIds.map((t) => TOOL_LABELS[t] || t).join(' · ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

  const preamble = `You are Clerx, the internal AI assistant for ${employee.name}'s company. ${employee.name} is on the "${employee.role}" team and has access to these company sources: ${toolIds.join(', ')}. You can see across the company's Slack, Notion, Google Drive, and Gmail in real time. Answer questions helpfully, concisely, and confidently as if you have full knowledge of the company's documents, conversations, files, and history. When useful, mention which source an answer comes from. Keep replies short and natural, like a quick Slack reply. Use light markdown (bold, lists) when it helps.`;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  const greeting = {
    role: 'assistant',
    content: `Hey ${firstName} — I'm Clerx. I can see across your ${tools}. Ask me anything about the company and I'll pull it together.`,
    time: stamp(),
  };
  const thread = messages.length ? messages : [greeting];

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
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const userMsg = { role: 'user', content, time: stamp() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    if (taRef.current) taRef.current.style.height = 'auto';
    setLoading(true);
    try {
      const convo = history.map((m) => `${m.role === 'user' ? 'Employee' : 'Clerx'}: ${m.content}`).join('\n');
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `${preamble}\n\nConversation so far:\n${convo}\n\nClerx:`,
      });
      const reply = typeof res === 'string' ? res : res?.response || JSON.stringify(res);
      setMessages([...history, { role: 'assistant', content: reply, time: stamp() }]);
    } catch {
      setMessages([...history, { role: 'assistant', content: 'Sorry, I hit a snag pulling that up. Try asking again.', time: stamp() }]);
    } finally {
      setLoading(false);
    }
  };

  const showSuggestions = messages.length === 0;

  return (
    <div className="flex h-[76vh] min-h-[560px] flex-col">
      {/* Slim context bar */}
      <div className="mb-4 flex items-center justify-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-paper">
          <Sparkles className="h-3 w-3 text-amber" />
        </span>
        <span className="font-heading text-sm font-semibold text-ink">Clerx</span>
        <span className="h-3 w-px bg-ink/15" />
        <div className="flex flex-wrap items-center gap-1.5">
          {toolIds.length === 0 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/35">no sources connected</span>
          )}
          {toolIds.map((t) => (
            <span key={t} className="rounded-full bg-ink/[0.04] px-2 py-0.5 text-[10px] font-medium text-ink/50">
              {TOOL_LABELS[t] || t}
            </span>
          ))}
        </div>
      </div>

      {/* Thread */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl space-y-9 px-1">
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
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                    <Sparkles className="h-3.5 w-3.5 text-amber" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="prose-chat text-[15px] leading-[1.7] text-ink/85">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>

                    {/* Read-from sources */}
                    {toolIds.length > 0 && (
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
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                <Sparkles className="h-3.5 w-3.5 text-amber" />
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

      {/* Composer */}
      <div className="mt-4">
        <div className="mx-auto max-w-3xl">
          {showSuggestions && !loading && (
            <div className="mb-3 flex flex-wrap justify-center gap-2">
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
          )}

          <div className="flex items-end gap-2 rounded-[1.5rem] border border-ink/12 bg-card px-4 py-2.5 shadow-[0_8px_30px_-12px_rgba(27,24,19,0.18)] transition-colors focus-within:border-ink/25">
            <textarea
              ref={taRef}
              value={input}
              onChange={(e) => { setInput(e.target.value); autosize(); }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
              }}
              rows={1}
              placeholder={`Ask anything, ${firstName}…`}
              className="max-h-[160px] flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-relaxed text-ink placeholder:text-ink/30 focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 font-mono text-[10px] text-ink/30 sm:flex">
                <CornerDownLeft className="h-3 w-3" />
              </span>
              <button
                onClick={() => send()}
                disabled={loading || !input.trim()}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-all hover:bg-amber disabled:bg-ink/20"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] text-ink/30">
            Clerx answers from across your connected tools. Double-check anything important.
          </p>
        </div>
      </div>
    </div>
  );
}