import React from 'react';
import { Lock, ShieldCheck, KeyRound, Eye, EyeOff } from 'lucide-react';
import { Image } from '@/components/ui/image';

const KEYCARD_IMAGE = 'https://media.base44.com/images/public/6a5f905ba1f59e8fd4b14b34/f92a2606f_generated_95fc21f1.png';

const permissions = [
  { label: 'Financials', granted: false, icon: Lock },
  { label: 'Client Files', granted: true, icon: ShieldCheck },
  { label: 'Internal Docs', granted: true, icon: Eye },
  { label: 'HR Records', granted: false, icon: EyeOff },
];

export default function PermissionPrism() {
  return (
    <section id="access" className="relative overflow-hidden px-6 py-32 md:py-44">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left — narrative */}
        <div className="reveal-blur">
          <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-amber">
            <KeyRound className="h-4 w-4" /> The Permission Prism
          </div>
          <h2
            className="font-heading font-bold leading-[0.95] tracking-tight text-silver text-balance"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
          >
            You don't hand over the keys. You draw the borders.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every employee gets a single access code. You decide — down to the folder —
            what the AI is allowed to see and answer from. Sensitive stuff stays in the
            vault. The rest flows freely to whoever needs it.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3">
            {permissions.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.label}
                  className={`glass-panel flex items-center gap-3 rounded-xl px-4 py-3.5 ${
                    p.granted ? 'border-amber/30' : ''
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      p.granted ? 'bg-amber/15 text-amber' : 'bg-white/5 text-muted-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-silver">{p.label}</span>
                    <span className={`text-xs ${p.granted ? 'text-amber' : 'text-muted-foreground'}`}>
                      {p.granted ? 'Accessible' : 'Restricted'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — the frosted keycard + radial hierarchy */}
        <div className="reveal-blur relative flex items-center justify-center">
          {/* radial hierarchy map */}
          <div className="relative h-[440px] w-full max-w-md">
            {/* concentric rings */}
            {[180, 130, 80].map((r, i) => (
              <div
                key={r}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
                style={{ width: r * 2, height: r * 2, borderColor: i === 1 ? 'rgba(255,184,0,0.15)' : undefined }}
              />
            ))}
            {/* employee nodes */}
            {[
              { x: 0, y: -170, label: 'Ops', live: true },
              { x: 165, y: -40, label: 'Sales', live: true },
              { x: 100, y: 145, label: 'Dev', live: false },
              { x: -100, y: 145, label: 'Mktg', live: true },
              { x: -165, y: -40, label: 'HR', live: false },
            ].map((n) => (
              <div
                key={n.label}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(${n.x}px, ${n.y}px) translate(-50%, -50%)` }}
              >
                <div className={`flex flex-col items-center gap-1.5 ${n.live ? 'opacity-100' : 'opacity-40'}`}>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full glass-panel-strong text-xs font-medium ${n.live ? 'text-amber' : 'text-muted-foreground'}`}
                  >
                    {n.label.slice(0, 1)}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{n.label}</span>
                </div>
                {/* connection thread to center */}
                <span
                  className="absolute left-1/2 top-1/2 -z-10 h-px origin-left"
                  style={{
                    width: Math.hypot(n.x, n.y),
                    transform: `rotate(${Math.atan2(n.y, n.x)}rad)`,
                    background: n.live
                      ? 'linear-gradient(90deg, rgba(255,184,0,0.4), transparent)'
                      : 'linear-gradient(90deg, rgba(226,232,240,0.1), transparent)',
                  }}
                />
              </div>
            ))}
            {/* center — owner */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-amber/20 blur-xl animate-glow-pulse" />
                <Image
                  src={KEYCARD_IMAGE}
                  alt="Encrypted access keycard — the leader's control surface"
                  fittingType="fill"
                  className="relative h-20 w-20 rounded-full object-cover ring-2 ring-amber/40"
                />
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.25em] text-amber">
                  You · Owner
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}