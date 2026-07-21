import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-32 pb-20 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — the pitch */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            For founders who are tired of being the answer machine
          </div>

          <h1
            className="font-heading font-extrabold leading-[0.95] tracking-tight text-silver text-balance"
            style={{ fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)' }}
          >
            Stop being the search engine for your own company.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Clerx plugs into the tools your team already uses — Slack, Notion, Drive,
            email — and answers their questions for you. You hand out access codes. You
            draw the lines. The questions stop landing in your inbox.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              to="/connect"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-amber px-8 py-3.5 text-base font-semibold text-obsidian transition-transform hover:scale-[1.02]"
            >
              Connect your stack
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#oracle"
              className="inline-flex h-12 items-center rounded-full border border-white/10 px-8 py-3.5 text-base font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber"
            >
              See it answer
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="font-mono text-amber">12s</span> to connect
            </span>
            <span className="h-4 w-px bg-white/10" />
            <span className="flex items-center gap-2">
              <span className="font-mono text-amber">0</span> data migrated
            </span>
          </div>
        </div>

        {/* Right — a faux product window */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-amber/[0.04] blur-2xl" />
          <div className="glass-panel-strong relative overflow-hidden rounded-2xl">
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">clerx — ops team</span>
            </div>

            {/* question */}
            <div className="p-6">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3">
                <span className="font-mono text-xs text-muted-foreground">›</span>
                <span className="text-sm text-silver">Where's the latest brand kit?</span>
              </div>

              {/* answer */}
              <div className="mt-5">
                <div className="mb-2 text-xs font-medium uppercase tracking-wider text-amber">Clerx</div>
                <p className="text-sm leading-relaxed text-silver/90">
                  Approved brand kit lives in Drive → Marketing → Brand_2026. Logos and
                  color tokens are current as of last Tuesday — matched against the Notion
                  brand page.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { n: 'Drive', c: '#FFB800' },
                    { n: 'Notion', c: '#E2E8F0' },
                  ].map((s) => (
                    <span
                      key={s.n}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-silver"
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.c }} />
                      {s.n}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* access code footer */}
            <div className="flex items-center justify-between border-t border-white/5 px-6 py-3.5">
              <span className="font-mono text-xs text-muted-foreground">access · CLERX-7F2A</span>
              <span className="text-xs text-muted-foreground">3 tools · 1,204 docs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}