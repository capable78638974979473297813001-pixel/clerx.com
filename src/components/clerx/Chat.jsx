import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, CornerDownLeft } from 'lucide-react';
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
  const tools = (employee.tools || []).map((t) => TOOL_LABELS[t] || t).join(' · ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

  const preamble = `You are Clerx, the internal AI assistant for ${employee.name}'s company. ${employee.name} is on the "${employee.role}" team and has access to these company sources: ${(employee.tools || []).join(', ')}. You can see across the company's Slack, Notion, Google Drive, and Gmail in real time. Answer questions helpfully, concisely, and confidently as if you have full knowledge of the company's documents, conversations, files, and history. When useful, mention which source an answer comes from. Keep replies short and natural, like a quick Slack reply. Use light markdown (bold, lists) when it helps.`;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  const greeting = {
    role: 'assistant',
    content: `Hey ${firstName} — I'm Clerx. I can see your ${tools}. Ask me anything about the company and I'll pull it together.`,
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
    ta.style.height = Math.min(ta.scrollHeight, 140) + 'px';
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
    <div className="flex h-[72vh] min-h-[520px] flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-card shadow-[0_1px_3px_rgba(27,24,19,0.04),0_20px_50px_-20px_rgba(27,24,19,0.12)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-ink/10 bg-gradient-to-b from-amber/[0.06] to-transparent px-6 py-4">
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
          <Sparkles className="h-4 w-4 text-amber" />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-amber" />
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-heading text-[15px] font-semibold text-ink">Clerx</span>
            <span className="rounded-full bg-amber/10 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.15em] text-amber">Live</span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink/40">Reading · {tools}</div>
        </div>
        <div className="hidden text-right sm:block">
          <div className="text-xs font-medium text-ink/70">{employee.name}</div>
          <div className="font-mono text-[10px] tracking-[0.12em] text-ink/35">{employee.code}</div>
        </div>
      </div>

      {/* Thread */}
      <div ref={scrollRef} className="flex-1 space-y-7 overflow-y-auto bg-paper/50 px-5 py-8 sm:px-8">
        {thread.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {m.role === 'assistant' ? (
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
                <Sparkles className="h-3.5 w-3.5 text-amber" />
              </span>
            ) : (
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber/15 font-heading text-xs font-semibold text-amber">
                {employee.name.charAt(0).toUpperCase()}
              </span>
            )}
            <div className={`flex max-w-[80%] flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`rounded-2xl px-4 py-3 text-[14px] leading-[1.6] ${
                  m.role === 'user'
                    ? 'rounded-tr-sm bg-ink text-paper'
                    : 'rounded-tl-sm border border-ink/10 bg-card text-ink shadow-sm'
                }`}
              >
                {m.role === 'assistant' ? (
                  <div className="prose-chat">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>
              {m.time && <span className="mt-1.5 px-1 font-mono text-[10px] text-ink/30">{m.time}</span>}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
              <Sparkles className="h-3.5 w-3.5 text-amber" />
            </span>
            <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-ink/10 bg-card px-4 py-4 shadow-sm">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-amber/60" />
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {showSuggestions && !loading && (
        <div className="border-t border-ink/10 bg-card px-5 py-4 sm:px-8">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Try asking</div>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-ink/10 bg-paper px-3.5 py-2 text-xs text-ink/60 transition-all hover:border-amber hover:bg-amber/5 hover:text-amber"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer */}
      <div className="border-t border-ink/10 bg-card p-4 sm:px-8">
        <div className="flex items-end gap-2 rounded-2xl border border-ink/10 bg-paper px-4 py-2 transition-colors focus-within:border-amber focus-within:ring-2 focus-within:ring-amber/15">
          <textarea
            ref={taRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); autosize(); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
            }}
            rows={1}
            placeholder={`Ask Clerx anything, ${firstName}…`}
            className="max-h-[140px] flex-1 resize-none bg-transparent py-2 text-sm text-ink placeholder:text-ink/30 focus:outline-none"
          />
          <div className="flex items-center gap-2 pb-1">
            <span className="hidden items-center gap-1 font-mono text-[10px] text-ink/30 sm:flex">
              <CornerDownLeft className="h-3 w-3" /> to send
            </span>
            <button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber text-paper transition-all hover:scale-105 hover:bg-ink disabled:opacity-25 disabled:hover:scale-100 disabled:hover:bg-amber"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}