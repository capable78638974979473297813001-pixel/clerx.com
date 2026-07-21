import React, { useState, useEffect } from 'react';
import { Search, Sparkles, ArrowRight } from 'lucide-react';

const ORACLE_IMAGE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/82207f757_generated_58dedcbb.png';

const examples = [
  {
    q: 'What did the client approve in the last Slack thread?',
    a: 'Acme Corp approved the revised Q3 statement of work on Tuesday. The final numbers are locked at $48,200 — confirmed by Sarah in #acme-launch and matched against the Notion SOW v3.',
    sources: [
      { name: 'Slack', tint: '#E01E5A', detail: '#acme-launch · Tue' },
      { name: 'Notion', tint: '#E2E8F0', detail: 'SOW v3 · Section 4' },
    ],
  },
  {
    q: 'Where is the brand asset library?',
    a: 'The approved brand kit lives in Drive → Marketing → Brand_2026. Logos, type, and color tokens are current as of last week. The Notion brand page links out to the same folder.',
    sources: [
      { name: 'Drive', tint: '#FFB800', detail: 'Marketing/Brand_2026' },
      { name: 'Notion', tint: '#E2E8F0', detail: 'Brand Page' },
    ],
  },
];

export default function OracleInterface() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % examples.length), 7000);
    return () => clearInterval(t);
  }, []);

  const ex = examples[active];

  return (
    <section id="oracle" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <div className="reveal-blur mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-amber">
            <Sparkles className="h-4 w-4" /> The Oracle Interface
          </div>
          <h2
            className="font-heading font-bold leading-[0.95] tracking-tight text-silver text-balance"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
          >
            One question. Every source. The answer, synthesized.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Clerx doesn't hand back a pile of links. It reads across your stack and
            writes you the answer — then draws a thread back to exactly where it came from.
          </p>
        </div>

        {/* split-screen oracle */}
        <div className="reveal-blur mt-16 grid gap-4 lg:grid-cols-2">
          {/* left — the question */}
          <div className="glass-panel-strong relative flex min-h-[420px] flex-col justify-between rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <Search className="h-4 w-4" /> Asked by employee
            </div>
            <div className="flex flex-col gap-3">
              {examples.map((e, i) => (
                <button
                  key={e.q}
                  onClick={() => setActive(i)}
                  className={`text-left text-xl font-medium leading-snug transition-colors md:text-2xl ${
                    i === active ? 'text-silver' : 'text-muted-foreground/60 hover:text-muted-foreground'
                  }`}
                >
                  "{e.q}"
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex h-7 items-center rounded-full bg-white/5 px-3 font-mono text-[11px]">access · ops-team</span>
            </div>
          </div>

          {/* right — the synthesis */}
          <div className="glass-panel-strong relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl p-8 md:p-10">
            {/* source threads */}
            <div className="absolute right-8 top-8 flex items-center gap-2">
              {ex.sources.map((s) => (
                <span
                  key={s.name}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-obsidian/60 px-2.5 py-1 text-[11px] text-silver"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.tint, boxShadow: `0 0 8px ${s.tint}` }} />
                  {s.name}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber">
              <Sparkles className="h-4 w-4" /> Clerx synthesis
            </div>

            <p className="mt-8 flex-1 text-lg leading-relaxed text-silver md:text-xl">
              {ex.a}
            </p>

            {/* source threads visual */}
            <div className="mt-8 space-y-2.5">
              {ex.sources.map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.tint, boxShadow: `0 0 10px ${s.tint}` }} />
                  <span className="h-px flex-1 bg-gradient-to-r from-amber/40 to-transparent" />
                  <span className="text-xs text-muted-foreground">
                    {s.name} · <span className="font-mono">{s.detail}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#connect" className="group inline-flex items-center gap-2 text-sm font-medium text-amber">
            Try Clerx on your own stack
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}