import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import ToolConnect from '@/components/clerx/onboarding/ToolConnect';
import TeamSetup from '@/components/clerx/onboarding/TeamSetup';
import Navbar from '@/components/clerx/Navbar';

export default function Connect() {
  const navigate = useNavigate();
  const [step, setStep] = useState('tools');
  const [connected, setConnected] = useState({ slack: false, notion: false, drive: false, gmail: false });
  const [connectingTool, setConnectingTool] = useState(null);
  const [employees, setEmployees] = useState([]);

  const connectedTools = Object.entries(connected).filter(([, v]) => v).map(([k]) => k);

  const connectTool = (id) => {
    setConnectingTool(id);
    setTimeout(() => {
      setConnected((prev) => ({ ...prev, [id]: true }));
      setConnectingTool(null);
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-obsidian text-silver">
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 pb-28 pt-32">
        {/* progress */}
        <div className="mb-10 flex items-center gap-2 text-xs">
          {['Connect tools', 'Add your team', 'Done'].map((label, i) => {
            const order = ['tools', 'team', 'done'];
            const active = order.indexOf(step) >= i;
            return (
              <React.Fragment key={label}>
                <span className={`flex items-center gap-1.5 ${active ? 'text-amber' : 'text-muted-foreground'}`}>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${active ? 'bg-amber text-obsidian' : 'bg-white/10'}`}>
                    {i + 1}
                  </span>
                  {label}
                </span>
                {i < 2 && <span className="h-px w-6 bg-white/10" />}
              </React.Fragment>
            );
          })}
        </div>

        {step === 'tools' && (
          <>
            <ToolConnect connected={connected} connectingTool={connectingTool} onConnect={connectTool} />
            <div className="mt-10 flex justify-between">
              <button onClick={() => navigate('/')} className="inline-flex h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-silver">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={() => setStep('team')}
                disabled={connectedTools.length === 0}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-amber px-7 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {step === 'team' && (
          <>
            <TeamSetup connectedTools={connectedTools} employees={employees} setEmployees={setEmployees} />
            <div className="mt-10 flex justify-between">
              <button onClick={() => setStep('tools')} className="inline-flex h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-silver">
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
            <CheckCircle2 className="mx-auto h-14 w-14 text-amber" />
            <h2 className="mt-6 font-heading text-3xl font-bold text-silver">You're live.</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              {connectedTools.length} tools connected, {employees.length} {employees.length === 1 ? 'person' : 'people'} onboarded.
              Hand them their codes — Clerx starts answering so you don't have to.
            </p>
            <div className="mt-8 space-y-2">
              {employees.map((e) => (
                <div key={e.id} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-5 py-3 text-left">
                  <span className="text-sm text-silver">{e.name} · {e.role}</span>
                  <span className="font-mono text-sm text-amber">{e.code}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/')}
              className="mt-10 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-7 text-sm font-medium text-silver transition-colors hover:border-amber/40 hover:text-amber"
            >
              Back to home
            </button>
          </div>
        )}
      </main>
    </div>
  );
}