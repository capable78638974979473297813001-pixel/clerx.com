import React from 'react';
import IntegrationBadge, { brands } from './IntegrationBadge';
import { Image } from '@/components/ui/image';

const LATTICE_IMAGE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/88eddb719_generated_1d5a31c8.png';

export default function IntegrationStack() {
  return (
    <section id="stack" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal-blur relative">
            <div className="relative overflow-hidden rounded-3xl border border-white/5">
              <Image
                src={LATTICE_IMAGE}
                alt="A connected lattice of glowing filaments — your unified stack"
                fittingType="fill"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
            </div>
            {/* floating badges over the lattice */}
            <div className="absolute -bottom-5 left-6 flex flex-wrap gap-2">
              {brands.slice(0, 4).map((b) => (
                <IntegrationBadge key={b.name} name={b.name} tint={b.tint} />
              ))}
            </div>
          </div>

          <div className="reveal-blur">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-amber">
              Your stack, connected
            </div>
            <h2
              className="font-heading font-bold leading-[0.98] tracking-tight text-silver text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
            >
              The tools your team already lives in. Working together, finally.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Connect once. Clerx reads across Slack threads, Notion docs, Drive folders,
              and your inbox as they change. No migration, no new tab to babysit — just
              answers that know where things actually are.
            </p>
            <ul className="mt-9 space-y-4">
              {[
                'Reads across apps as they change — nothing goes stale.',
                'Every answer links back to its source, so you can trust it.',
                'Permissions travel with the data, never against it.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber shadow-[0_0_10px_rgba(255,184,0,0.7)]" />
                  <span className="text-silver/90">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}