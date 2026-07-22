import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative px-6 pt-36 pb-24 md:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — the pitch */}
        <div>
          <div className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-8 bg-amber/60" />
            For founders tired of being the answer machine
          </div>

          <h1
            className="font-heading font-extrabold leading-[0.94] tracking-[-0.02em] text-silver text-balance"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.25rem)' }}
          >
            Stop being the search engine for your own company.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-[1.7] text-muted-foreground">
            Clerx plugs into the tools your team already uses — Slack, Notion, Drive,
            email — and answers their questions for you. You hand out access codes. You
            draw the lines. The questions stop landing in your inbox.
          </p>

          <div className="mt-11 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              to="/connect"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-amber px-8 text-base font-semibold text-obsidian transition-transform hover:scale-[1.02]"
            >
              Connect your stack
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#oracle"
              className="inline-flex h-12 items-center rounded-full border border-white/10 px-8 text-base font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber"
            >
              See it answer
            </a>
          </div>

          <div className="mt-14 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-mono text-xl text-silver">12s</div>
              <div className="mt-1 text-xs">to connect</div>
            </div>
            <div className="h-8 w-px bg-white/8" />
            <div>
              <div className="font-mono text-xl text-silver">0</div>
              <div className="mt-1 text-xs">data migrated</div>
            </div>
            <div className="h-8 w-px bg-white/8" />
            <div>
              <div className="font-mono text-xl text-silver">1</div>
              <div className="mt-1 text-xs">code per person</div>
            </div>
          </div>
        </div>

        {/* Right — a faux product window */}
        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-white/8 bg-obsidian-soft">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="ml-3 font-mono text-[11px] text-muted-foreground">clerx — ops team</span>
            </div>

            <div className="p-7">
              <div className="flex items-center gap-3 border-b border-white/5 pb-5">
                <span className="font-mono text-xs text-muted-foreground">›</span>
                <span className="text-sm text-silver">Where's the latest brand kit?</span>
              </div>

              <div className="pt-5">
                <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-amber">Clerx</div>
                <p className="text-[15px] leading-[1.7] text-silver/85">
                  The approved brand kit lives in Drive → Marketing → Brand_2026. Logos
                  and color tokens are current as of last Tuesday — matched against the
                  Notion brand page.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    { n: 'Drive', c: '#FFB800' },
                    { n: 'Notion', c: '#E2E8F0' },
                  ].map((s) => (
                    <span
                      key={s.n}
                      className="inline-flex items-center gap-1.5 rounded border border-white/10 px-2.5 py-1 text-[11px] text-silver"
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.c }} />
                      {s.n}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 px-7 py-4">
              <span className="font-mono text-[11px] text-muted-foreground">access · CLERX-7F2A</span>
              <span className="text-[11px] text-muted-foreground">3 tools · 1,204 docs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}