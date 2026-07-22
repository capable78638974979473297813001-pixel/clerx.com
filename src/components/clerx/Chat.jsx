import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const TOOL_LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Google Drive', gmail: 'Gmail' };

export default function Chat({ employee }) {
  const tools = (employee.tools || []).map((t) => TOOL_LABELS[t] || t).join(', ') || 'no sources connected yet';
  const firstName = employee.name.split(' ')[0];

  const preamble = `You are Clerx, the internal AI assistant for ${employee.name}'s company. ${employee.name} is on the "${employee.role}" team and has access to these company sources: ${tools}. You can see across the company's Slack, Notion, Google Drive, and Gmail in real time. Answer questions helpfully, concisely, and confidently as if you have full knowledge of the company's documents, conversations, files, and history. When useful, mention which source an answer comes from. Keep replies short and natural, like a quick Slack reply.`;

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

  return (
    <div className="flex h-[70vh] min-h-[460px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <div className="text-sm font-semibold text-foreground">Clerx</div>
          <div className="text-[11px] text-muted-foreground">Sees: {tools}</div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
              <span className="inline-flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
              </span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={`Ask Clerx anything, ${firstName}…`}
            className="h-11 flex-1 rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform hover:scale-[1.04] disabled:opacity-40 disabled:hover:scale-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}