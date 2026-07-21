import React from 'react';
import { Lock, ShieldCheck, KeyRound } from 'lucide-react';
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
    <section id="access" className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left — narrative */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-amber">
            <KeyRound className="h-4 w-4" /> Access control
          </div>
          <h2
            className="font-heading font-bold leading-[0.98] tracking-tight text-silver text-balance"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
          >
            You don't hand over the keys. You draw the lines.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every employee gets a single access code. You decide — down to the folder —
            what Clerx is allowed to see and answer from. Sensitive stuff stays locked.
            The rest flows to whoever needs it.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3">
            {permissions.map((p) => (
              <div
                key={p.label}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 ${
                  p.granted ? 'border-amber/25 bg-amber/[0.04]' : 'border-white/5 bg-white/[0.02]'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    p.granted ? 'bg-amber/15 text-amber' : 'bg-white/5 text-muted-foreground'
                  }`}
                >
                  {p.granted ? <ShieldCheck className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-silver">{p.label}</span>
                  <span className={`text-xs ${p.granted ? 'text-amber' : 'text-muted-foreground'}`}>
                    {p.granted ? 'Accessible' : 'Restricted'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — access code card */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-full max-w-sm">
            <div className="glass-panel-strong overflow-hidden rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Employee access code</span>
                <Image
                  src={KEYCARD_IMAGE}
                  alt="Access keycard"
                  fittingType="fill"
                  className="h-8 w-8 rounded-full object-cover"
                />
              </div>

              <div className="mt-8 font-mono text-3xl font-semibold tracking-[0.3em] text-silver">
                7F2A&nbsp;<span className="text-muted-foreground/40">9KQ</span>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-5 text-xs text-muted-foreground">
                <span>Marcus · Ops</span>
                <span>expires Aug 14</span>
              </div>
            </div>

            {/* permission scope */}
            <div className="mt-3 flex flex-wrap gap-2 px-1">
              {['Drive', 'Notion', 'Slack'].map((s) => (
                <span key={s} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-silver">
                  {s}
                </span>
              ))}
              <span className="rounded-md border border-white/5 bg-white/[0.02] px-2.5 py-1 text-[11px] text-muted-foreground">
                +1 restricted
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}