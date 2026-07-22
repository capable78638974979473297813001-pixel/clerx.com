import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import ToolConnect from '@/components/clerx/onboarding/ToolConnect';
import TeamSetup from '@/components/clerx/onboarding/TeamSetup';

const STEPS = [
  { id: 'tools', label: 'Connect' },
  { id: 'team', label: 'Team' },
  { id: 'done', label: 'Live' },
];

export default function Connect() {
  const navigate = useNavigate();
  const [step, setStep] = useState('tools');
  const [connected, setConnected] = useState({ slack: false, notion: false, drive: false, gmail: false });
  const [connectingTool, setConnectingTool] = useState(null);
  const [employees, setEmployees] = useState([]);

  const connectedTools = Object.entries(connected).filter(([, v]) => v).map(([k]) => k);
  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const connectTool = (id) => {
    setConnectingTool(id);
    setTimeout(() => {
      setConnected((prev) => ({ ...prev, [id]: true }));
      setConnectingTool(null);
    }, 1100);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-obsidian text-silver">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-amber/[0.06] blur-[120px]" />

      {/* focused header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber shadow-[0_0_16px_rgba(255,184,0,0.8)]" />
          <span className="font-heading text-sm font-semibold tracking-[0.25em] text-silver">CLERX</span>
        </Link>
        <Link to="/" className="text-xs text-muted-foreground transition-colors hover:text-silver">Exit</Link>
      </header>

      {/* progress rail */}
      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <div className="flex items-center gap-3">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.id}>
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full transition-colors ${i <= stepIndex ? 'bg-amber' : 'bg-white/15'}`} />
                <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${i <= stepIndex ? 'text-amber' : 'text-muted-foreground/50'}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && <span className={`h-px flex-1 ${i < stepIndex ? 'bg-amber/40' : 'bg-white/10'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-2xl px-6 pb-28 pt-14">
        {step === 'tools' && (
          <>
            <ToolConnect connected={connected} connectingTool={connectingTool} onConnect={connectTool} />
            <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-6">
              <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-silver">
                <ArrowLeft className="h-4 w-4" /> Cancel
              </button>
              <button
                onClick={() => setStep('team')}
                disabled={connectedTools.length === 0}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] disabled:opacity-30 disabled:hover:scale-100"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {step === 'team' && (
          <>
            <TeamSetup connectedTools={connectedTools} employees={employees} setEmployees={setEmployees} />
            <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-6">
              <button onClick={() => setStep('tools')} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-silver">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={() => setStep('done')}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
              >
                Finish setup <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {step === 'done' && (
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">All set</span>
            <h2 className="mt-5 font-heading text-4xl font-bold tracking-tight text-silver sm:text-5xl">
              Your team is live.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {connectedTools.length} tools connected. {employees.length} {employees.length === 1 ? 'keycard' : 'keycards'} issued.
              Hand them out — Clerx takes it from here.
            </p>

            <div className="mt-12 space-y-2 text-left">
              {employees.map((e) => (
                <div key={e.id} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-5 py-3.5">
                  <div>
                    <div className="text-sm font-medium text-silver">{e.name}</div>
                    <div className="text-xs text-muted-foreground">{e.role}</div>
                  </div>
                  <span className="font-mono text-sm tracking-[0.15em] text-amber">{e.code}</span>
                </div>
              ))}
            </div>

            <Link
              to="/"
              className="mt-12 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-7 text-sm font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber"
            >
              Back to home
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}