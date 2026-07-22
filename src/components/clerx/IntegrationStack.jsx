import React from 'react';
import { Image } from '@/components/ui/image';

const TEXTURE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/4e4dec9b7_generated_image.png';

const STACK = [
  { name: 'Slack', tint: '#E01E5A', detail: 'Channels, threads, DMs' },
  { name: 'Notion', tint: '#1B1813', detail: 'Docs, wikis, databases' },
  { name: 'Drive', tint: '#B97312', detail: 'Files and folders' },
  { name: 'Gmail', tint: '#B97312', detail: 'Shared inbox history' },
];

const POINTS = [
  'Reads across apps as they change — nothing goes stale.',
  'Every answer links back to its source, so you can trust it.',
  'Permissions travel with the data, never against it.',
];

export default function IntegrationStack() {
  return (
    <section id="stack" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-20 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-border">
              <Image
                src={TEXTURE}
                alt="Warm paper texture"
                fittingType="fill"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {STACK.map((t, i) => (
                <div key={t.name} className="flex items-center gap-6 py-5">
                  <span className="w-6 font-mono text-xs text-muted-foreground/50">{String(i + 1).padStart(2, '0')}</span>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.tint }} />
                  <span className="flex-1 text-base font-medium text-foreground">{t.name}</span>
                  <span className="text-sm text-muted-foreground">{t.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-accent" />
              Your stack, connected
            </div>
            <h2
              className="font-heading font-extrabold leading-[0.98] tracking-[-0.02em] text-foreground text-balance"
              style={{ fontSize: 'clamp(2rem, 4.3vw, 3.75rem)' }}
            >
              The tools your team already lives in. Working together, finally.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-[1.7] text-muted-foreground">
              Connect once. Clerx reads across Slack threads, Notion docs, Drive folders,
              and your inbox as they change. No migration, no new tab to babysit — just
              answers that know where things actually are.
            </p>
            <ul className="mt-9 space-y-4">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="text-foreground/85">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}