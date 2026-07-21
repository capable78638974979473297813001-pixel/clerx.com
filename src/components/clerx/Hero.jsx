import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Image } from '@/components/ui/image';
import DataParticles from './DataParticles';
import IntegrationBadge, { brands } from './IntegrationBadge';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/1190cc933_generated_634557c2.png';

export default function Hero() {
  return (
    <section id="top" className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20">
      <DataParticles density={34} />

      {/* radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0B0D_75%)]" />

      {/* orbiting integration chips */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 md:block">
        <div className="absolute inset-0 animate-[spin_40s_linear_infinite]">
          {brands.map((b, i) => {
            const angle = (i / brands.length) * Math.PI * 2;
            const r = 230;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            return (
              <div
                key={b.name}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
              >
                <IntegrationBadge name={b.name} tint={b.tint} className="animate-[spin_40s_linear_infinite_reverse]" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="reveal-blur mb-8 inline-flex items-center gap-2 rounded-full border border-amber/20 bg-amber/5 px-4 py-1.5 text-xs font-medium text-amber">
          <Sparkles className="h-3.5 w-3.5" />
          The cognitive core for modern small business
        </div>

        <h1
          className="font-heading font-extrabold leading-[0.92] tracking-tight text-silver text-balance"
          style={{ fontSize: 'clamp(2.75rem, 8vw, 9rem)' }}
        >
          Stop being the
          <br />
          <span className="text-shimmer">search engine</span>
          <br />
          for your own company.
        </h1>

        <p className="mt-10 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
          Clerx connects to everything — Slack, Notion, Drive, email — and becomes the
          single source of truth your team can ask. You stay in control. You hand out
          access codes. The AI does the answering.
        </p>

        <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row">
          <a
            href="#connect"
            className="amber-pulse group inline-flex h-14 items-center gap-2 rounded-full bg-amber px-9 text-base font-semibold text-obsidian transition-transform hover:scale-[1.03]"
          >
            Connect Your Stack
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#oracle"
            className="inline-flex h-14 items-center gap-2 rounded-full border border-white/10 px-9 text-base font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber"
          >
            See the Oracle
          </a>
        </div>

        {/* the neural hub orb */}
        <div className="relative mt-20 h-64 w-64 sm:h-80 sm:w-80">
          <div className="absolute inset-0 rounded-full bg-amber/20 blur-3xl animate-glow-pulse" />
          <Image
            src={HERO_IMAGE}
            alt="Clerx neural core — liquid intelligence drawing in fragmented data"
            fittingType="fill"
            className="relative h-full w-full rounded-full object-cover shadow-[0_0_80px_rgba(255,184,0,0.3)]"
          />
        </div>

        <a href="#hub" className="mt-16 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-amber">
          Enter the core
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}