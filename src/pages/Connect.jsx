import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import Wordmark from '@/components/clerx/Wordmark';
import ToolConnect from '@/components/clerx/onboarding/ToolConnect';
import TeamSetup from '@/components/clerx/onboarding/TeamSetup';

const STEPS = [
  { id: 'tools', label: 'Connect' },
  { id: 'team', label: 'Team' },
  { id: 'done', label: 'Live' },
];

function makeCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return 'CLERX-' + Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export default function Connect() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState('tools');
  const [connected, setConnected] = useState({ slack: false, notion: false, drive: false });
  const [connectingTool, setConnectingTool] = useState(null);
  const [employees, setEmployees] = useState([]);

  const connectedTools = Object.entries(connected).filter(([, v]) => v).map(([k]) => k);
  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const connectTool = async (id) => {
    if (id === 'notion') {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { base44.auth.redirectToLogin(); return; }
      setConnectingTool('notion');
      try {
        const url = await base44.connectors.connectAppUser('6a6361800a193f2bafe7733f');
        const popup = window.open(url, '_blank', 'width=560,height=720');
        let done = false;
        const verify = async () => {
          try {
            const res = await base44.functions.invoke('notionSearch', { query: '' });
            if (res?.data?.connected) {
              done = true;
              clearInterval(timer);
              try { popup?.close(); } catch {}
              setConnected((prev) => ({ ...prev, notion: true }));
              setConnectingTool(null);
              return true;
            }
          } catch {}
          return false;
        };
        const timer = setInterval(async () => {
          if (done) return;
          await verify();
          if (!done && (!popup || popup.closed)) {
            clearInterval(timer);
            await verify();
          }
        }, 1500);
      } catch (e) {
        setConnectingTool(null);
      }
      return;
    }
    if (id === 'slack') {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { base44.auth.redirectToLogin(); return; }
      setConnectingTool('slack');
      try {
        const url = await base44.connectors.connectAppUser('6a6250468e7028d4e3a881a1');
        const popup = window.open(url, '_blank', 'width=560,height=720');
        let done = false;
        const verify = async () => {
          try {
            const res = await base44.functions.invoke('slackSearch', { query: '' });
            if (res?.data?.connected) {
              done = true;
              clearInterval(timer);
              try { popup?.close(); } catch {}
              setConnected((prev) => ({ ...prev, slack: true }));
              setConnectingTool(null);
              toast({ title: 'Slack linked', description: 'Your workspace is now connected.' });
              return true;
            }
          } catch {}
          return false;
        };
        const timer = setInterval(async () => {
          if (done) return;
          await verify();
          if (!done && (!popup || popup.closed)) {
            // Popup closed — one final check, then give up with a clear message.
            clearInterval(timer);
            const ok = await verify();
            if (!ok) {
              setConnectingTool(null);
              toast({
                title: 'Slack not linked',
                description: 'Authorization didn’t complete. Make sure the redirect URL is added in your Slack app settings.',
                variant: 'destructive',
              });
            }
          }
        }, 1500);
      } catch (e) {
        setConnectingTool(null);
        toast({ title: 'Slack not linked', description: e?.message || 'Something went wrong.', variant: 'destructive' });
      }
      return;
    }
    if (id === 'drive') {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { base44.auth.redirectToLogin(); return; }
      setConnectingTool('drive');
      try {
        const url = await base44.connectors.connectAppUser('6a66a352287c4a627760b32e');
        const popup = window.open(url, '_blank', 'width=560,height=720');
        let done = false;
        const verify = async () => {
          try {
            const res = await base44.functions.invoke('driveSearch', { query: '' });
            if (res?.data?.connected) {
              done = true;
              clearInterval(timer);
              try { popup?.close(); } catch {}
              setConnected((prev) => ({ ...prev, drive: true }));
              setConnectingTool(null);
              return true;
            }
          } catch {}
          return false;
        };
        const timer = setInterval(async () => {
          if (done) return;
          await verify();
          if (!done && (!popup || popup.closed)) {
            clearInterval(timer);
            await verify();
          }
        }, 1500);
      } catch (e) {
        setConnectingTool(null);
      }
      return;
    }
    if (id === 'gmail') {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { base44.auth.redirectToLogin(); return; }
      setConnectingTool('gmail');
      try {
        const url = await base44.connectors.connectAppUser('6a66a4fce914088bfd095f27');
        const popup = window.open(url, '_blank', 'width=560,height=720');
        let done = false;
        const verify = async () => {
          try {
            const res = await base44.functions.invoke('gmailSearch', { query: '' });
            if (res?.data?.connected) {
              done = true;
              clearInterval(timer);
              try { popup?.close(); } catch {}
              setConnected((prev) => ({ ...prev, gmail: true }));
              setConnectingTool(null);
              return true;
            }
          } catch {}
          return false;
        };
        const timer = setInterval(async () => {
          if (done) return;
          await verify();
          if (!done && (!popup || popup.closed)) {
            clearInterval(timer);
            await verify();
          }
        }, 1500);
      } catch (e) {
        setConnectingTool(null);
      }
      return;
    }
    if (id === 'calendar') {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { base44.auth.redirectToLogin(); return; }
      setConnectingTool('calendar');
      try {
        const url = await base44.connectors.connectAppUser('6a66a4f97fee2afa804aa16e');
        const popup = window.open(url, '_blank', 'width=560,height=720');
        let done = false;
        const verify = async () => {
          try {
            const res = await base44.functions.invoke('calendarSearch', { query: '' });
            if (res?.data?.connected) {
              done = true;
              clearInterval(timer);
              try { popup?.close(); } catch {}
              setConnected((prev) => ({ ...prev, calendar: true }));
              setConnectingTool(null);
              return true;
            }
          } catch {}
          return false;
        };
        const timer = setInterval(async () => {
          if (done) return;
          await verify();
          if (!done && (!popup || popup.closed)) {
            clearInterval(timer);
            await verify();
          }
        }, 1500);
      } catch (e) {
        setConnectingTool(null);
      }
      return;
    }
    setConnectingTool(id);
    setTimeout(() => {
      setConnected((prev) => ({ ...prev, [id]: true }));
      setConnectingTool(null);
    }, 1100);
  };

  const loadEmployees = async () => {
    const list = await base44.entities.Employee.list('-created_date', 200);
    setEmployees(list);
  };

  const addEmployee = async (name, role, tools) => {
    await base44.entities.Employee.create({
      name,
      role,
      code: makeCode(),
      tools,
      status: 'active',
    });
    await loadEmployees();
  };

  const toggleAccess = async (emp, tool) => {
    const tools = emp.tools?.includes(tool)
      ? emp.tools.filter((t) => t !== tool)
      : [...(emp.tools || []), tool];
    await base44.entities.Employee.update(emp.id, { tools });
    await loadEmployees();
  };

  const removeEmployee = async (emp) => {
    await base44.entities.Employee.delete(emp.id);
    await loadEmployees();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-paper text-ink">
      <header className="relative z-10 flex items-center justify-between px-6 py-6">
        <Wordmark />
        <Link to="/" className="text-xs text-ink/45 transition-colors hover:text-amber">Exit</Link>
      </header>

      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <div className="flex items-center gap-3">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.id}>
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full transition-colors ${i <= stepIndex ? 'bg-amber' : 'bg-ink/15'}`} />
                <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${i <= stepIndex ? 'text-amber' : 'text-ink/30'}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && <span className={`h-px flex-1 ${i < stepIndex ? 'bg-amber/40' : 'bg-ink/10'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-2xl px-6 pb-28 pt-14">
        {step === 'tools' && (
          <>
            <ToolConnect connected={connected} connectingTool={connectingTool} onConnect={connectTool} />
            <div className="mt-12 flex items-center justify-between border-t border-ink/10 pt-6">
              <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-sm text-ink/45 transition-colors hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Cancel
              </button>
              <button
                onClick={() => { loadEmployees(); setStep('team'); }}
                disabled={connectedTools.length === 0}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-all hover:bg-amber disabled:opacity-30 disabled:hover:bg-ink"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {step === 'team' && (
          <>
            <TeamSetup
              connectedTools={connectedTools}
              employees={employees}
              onAdd={addEmployee}
              onToggle={toggleAccess}
              onRemove={removeEmployee}
            />
            <div className="mt-12 flex items-center justify-between border-t border-ink/10 pt-6">
              <button onClick={() => setStep('tools')} className="inline-flex items-center gap-2 text-sm text-ink/45 transition-colors hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={() => setStep('done')}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-all hover:bg-amber"
              >
                Finish setup <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {step === 'done' && (
          <div className="text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber/10 text-amber">
              <Check className="h-6 w-6" />
            </span>
            <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-amber">All set</div>
            <h2 className="mt-5 font-heading text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
              Your team is <span className="italic text-amber">live.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/55">
              {connectedTools.length} tools connected. {employees.length} {employees.length === 1 ? 'keycard' : 'keycards'} issued.
              Hand them out — Clerx takes it from here.
            </p>

            <div className="mt-12 space-y-2 text-left">
              {employees.map((e) => (
                <div key={e.id} className="flex items-center justify-between rounded-xl border border-ink/10 bg-card px-5 py-3.5">
                  <div>
                    <div className="text-sm font-medium text-ink">{e.name}</div>
                    <div className="text-xs text-ink/45">{e.role}</div>
                  </div>
                  <span className="font-mono text-sm tracking-[0.12em] text-amber">{e.code}</span>
                </div>
              ))}
            </div>

            <Link
              to="/"
              className="mt-12 inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 px-7 text-sm font-medium text-ink transition-colors hover:border-amber hover:text-amber"
            >
              Back to home
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}