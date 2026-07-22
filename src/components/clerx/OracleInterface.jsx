import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

const examples = [
  {
    q: 'What did the client approve in the last Slack thread?',
    a: 'Acme approved the revised Q3 statement of work on Tuesday. Final numbers are locked at $48,200 — confirmed by Sarah in #acme-launch and matched against the Notion SOW v3.',
    sources: [
      { name: 'Slack', tint: '#E01E5A', detail: '#acme-launch · Tue' },
      { name: 'Notion', tint: '#E2E8F0', detail: 'SOW v3 · §4' },
    ],
  },
  {
    q: 'Where is the brand asset library?',
    a: 'The approved brand kit lives in Drive → Marketing → Brand_2026. Logos, type, and color tokens are current as of last week. The Notion brand page links to the same folder.',
    sources: [
      { name: 'Drive', tint: '#FFB800', detail: 'Marketing/Brand_2026' },
      { name: 'Notion', tint: '#E2E8F0', detail: 'Brand page' },
    ],
  },
];

export default function OracleInterface() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % examples.length), 7500);
    return () => clearInterval(t);
  }, []);

  const ex = examples[active];

  return (
    <section id="oracle" className="relative px-6 py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-8 bg-amber/60" />
            How it answers
            <span className="h-px w-8 bg-amber/60" />
          </div>
          <h2
            className="font-heading font-extrabold leading-[0.98] tracking-[-0.02em] text-silver text-balance"
            style={{ fontSize: 'clamp(2rem, 4.3vw, 3.75rem)' }}
          >
            One question. Every source. The answer, written out.
          </h2>
          <p className="mt-7 text-lg leading-[1.7] text-muted-foreground">
            Clerx doesn't dump a pile of links. It reads across your stack, writes the
            answer, and shows you exactly where it came from.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/8 bg-white/5 lg:grid-cols-2">
          {/* left — the question */}
          <div className="flex min-h-[400px] flex-col justify-between bg-obsidian-soft p-9">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              <Search className="h-3.5 w-3.5" /> Asked by an employee
            </div>
            <div className="flex flex-col gap-5">
              {examples.map((e, i) => (
                <button
                  key={e.q}
                  onClick={() => setActive(i)}
                  className={`text-left text-lg font-medium leading-snug transition-colors md:text-xl ${
                    i === active ? 'text-silver' : 'text-muted-foreground/40 hover:text-muted-foreground'
                  }`}
                >
                  "{e.q}"
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 items-center rounded border border-white/10 px-3 font-mono text-[11px] text-muted-foreground">
                access · ops-team
              </span>
            </div>
          </div>

          {/* right — the answer */}
          <div className="relative flex min-h-[400px] flex-col bg-obsidian-soft p-9">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.25em] text-amber">Clerx</span>
              <div className="flex items-center gap-2">
                {ex.sources.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-1.5 rounded border border-white/10 px-2.5 py-1 text-[11px] text-silver"
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.tint }} />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-7 flex-1 text-lg leading-[1.7] text-silver/90">
              {ex.a}
            </p>

            <div className="mt-8 space-y-3 border-t border-white/5 pt-6">
              {ex.sources.map((s) => (
                <div key={s.name} className="flex items-center gap-3 text-xs">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.tint }} />
                  <span className="text-silver">{s.name}</span>
                  <span className="font-mono text-muted-foreground">{s.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}