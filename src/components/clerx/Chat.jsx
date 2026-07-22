import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const TOOL_LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Google Drive', gmail: 'Gmail' };

export default function Chat({ employee }) {
  const tools = (employee.tools || []).map((t) => TOOL_LABELS[t] || t).join(' · ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

  const preamble = `You are Clerx, the internal AI assistant for ${employee.name}'s company. ${employee.name} is on the "${employee.role}" team and has access to these company sources: ${(employee.tools || []).join(', ')}. You can see across the company's Slack, Notion, Google Drive, and Gmail in real time. Answer questions helpfully, concisely, and confidently as if you have full knowledge of the company's documents, conversations, files, and history. When useful, mention which source an answer comes from. Keep replies short and natural, like a quick Slack reply.`;

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hey ${firstName} — I'm Clerx. I can see your ${tools}. Ask me anything about the company and I'll pull it together.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setLoading(true);
    try {
      const convo = history.map((m) => `${m.role === 'user' ? 'Employee' : 'Clerx'}: ${m.content}`).join('\n');
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `${preamble}\n\nConversation so far:\n${convo}\n\nClerx:`,
      });
      const reply = typeof res === 'string' ? res : res?.response || JSON.stringify(res);
      setMessages([...history, { role: 'assistant', content: reply }]);
    } catch {
      setMessages([...history, { role: 'assistant', content: 'Sorry, I hit a snag pulling that up. Try asking again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    'What did the client approve this week?',
    'Where is the brand asset library?',
    "What's our refund policy?",
  ];

  return (
    <div className="flex h-[68vh] min-h-[460px] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-ink/10 px-6 py-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/10 text-amber">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="flex-1">
          <div className="font-heading text-[15px] font-semibold text-ink">Clerx</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40">Reading · {tools}</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/10 px-2.5 py-1 text-[10px] font-medium text-amber">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" /> Live
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto bg-paper/40 px-6 py-7">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className="flex max-w-[80%] items-start gap-3">
              {m.role === 'assistant' && (
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber/10 text-amber">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
              )}
              <div
                className={`rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-ink text-paper rounded-tr-md'
                    : 'border border-ink/10 bg-card text-ink rounded-tl-md'
                }`}
              >
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber/10 text-amber">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <div className="flex gap-1 rounded-2xl border border-ink/10 bg-card px-4 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/30 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/30 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/30" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 border-t border-ink/10 bg-card px-6 py-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-xs text-ink/60 transition-colors hover:border-amber hover:text-amber"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="border-t border-ink/10 p-4">
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={`Ask Clerx anything, ${firstName}…`}
            className="h-11 flex-1 rounded-xl border border-ink/10 bg-paper px-4 text-sm text-ink placeholder:text-ink/35 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber text-paper transition-transform hover:scale-[1.05] disabled:opacity-30 disabled:hover:scale-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}