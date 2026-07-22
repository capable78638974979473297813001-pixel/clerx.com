import React from 'react';
import { Image } from '@/components/ui/image';

const KEYCARD_IMAGE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/f92a2606f_generated_95fc21f1.png';

const permissions = [
  { label: 'Financials', granted: false },
  { label: 'Client files', granted: true },
  { label: 'Internal docs', granted: true },
  { label: 'HR records', granted: false },
];

export default function PermissionPrism() {
  return (
    <section id="access" className="relative px-6 py-32 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
        {/* Left — narrative */}
        <div>
          <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-px w-8 bg-amber/60" />
            Access control
          </div>
          <h2
            className="font-heading font-extrabold leading-[0.98] tracking-[-0.02em] text-silver text-balance"
            style={{ fontSize: 'clamp(2rem, 4.3vw, 3.75rem)' }}
          >
            You don't hand over the keys. You draw the lines.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-[1.7] text-muted-foreground">
            Every employee gets a single access code. You decide — down to the folder —
            what Clerx is allowed to see and answer from. Sensitive stuff stays locked.
            The rest flows to whoever needs it.
          </p>

          <div className="mt-10 divide-y divide-white/5 border-y border-white/5">
            {permissions.map((p) => (
              <div key={p.label} className="flex items-center justify-between py-4">
                <span className="text-[15px] text-silver">{p.label}</span>
                <span className={`text-xs uppercase tracking-[0.2em] ${p.granted ? 'text-amber' : 'text-muted-foreground/60'}`}>
                  {p.granted ? 'Accessible' : 'Restricted'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — access code card */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-sm">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-obsidian-soft p-8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Employee access code</span>
                <Image
                  src={KEYCARD_IMAGE}
                  alt="Access keycard"
                  fittingType="fill"
                  className="h-7 w-7 rounded-full object-cover"
                />
              </div>

              <div className="mt-10 font-mono text-3xl font-semibold tracking-[0.25em] text-silver">
                7F2A&nbsp;<span className="text-muted-foreground/30">9KQ</span>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/5 pt-5 text-xs text-muted-foreground">
                <span>Marcus · Ops</span>
                <span>expires Aug 14</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Drive', 'Notion', 'Slack'].map((s) => (
                <span key={s} className="rounded border border-white/10 px-2.5 py-1 text-[11px] text-silver">
                  {s}
                </span>
              ))}
              <span className="rounded border border-white/5 px-2.5 py-1 text-[11px] text-muted-foreground">
                +1 restricted
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}