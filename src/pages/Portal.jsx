import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck, ShieldOff } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const TOOL_LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Drive', gmail: 'Gmail' };

export default function Portal() {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState('idle');
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    setStatus('loading');
    setError('');
    setEmployee(null);
    try {
      const matches = await base44.entities.Employee.filter({ code: code.trim().toUpperCase() }, '-created_date', 5);
      const match = matches.find(
        (m) => m.name.toLowerCase() === name.trim().toLowerCase()
      );
      if (!match) {
        setStatus('error');
        setError('No keycard found for that name and code. Check with your admin.');
        return;
      }
      if (match.status !== 'active') {
        setStatus('error');
        setError('This keycard has been revoked. Contact your admin.');
        return;
      }
      setEmployee(match);
      setStatus('found');
    } catch {
      setStatus('error');
      setError('Something went wrong. Try again.');
    }
  };

  const reset = () => {
    setStatus('idle');
    setEmployee(null);
    setName('');
    setCode('');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="font-heading text-sm font-semibold tracking-[0.25em] text-foreground">CLERX</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col px-6 py-20">
        <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-px w-8 bg-accent" />
          Employee portal
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">Enter your keycard.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Use the name and code your admin issued you.</p>

        {status !== 'found' ? (
          <form onSubmit={submit} className="mt-10 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Access code</label>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="CLERX-XXXX"
                className="h-12 w-full rounded-xl border border-border bg-card px-4 font-mono text-sm tracking-[0.15em] text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading' || !name.trim() || !code.trim()}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] disabled:opacity-40 disabled:hover:scale-100"
            >
              <KeyRound className="h-4 w-4" />
              {status === 'loading' ? 'Verifying…' : 'Unlock access'}
            </button>
          </form>
        ) : (
          <div className="mt-10">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Welcome</div>
                  <div className="mt-1 text-xl font-semibold text-foreground">{employee.name}</div>
                  <div className="text-sm text-muted-foreground">{employee.role}</div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Active
                </span>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Your code</div>
                <div className="mt-1 font-mono text-lg tracking-[0.2em] text-accent">{employee.code}</div>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">What Clerx can answer from for you</div>
                <div className="space-y-2">
                  {Object.entries(TOOL_LABELS).map(([id, label]) => {
                    const on = employee.tools?.includes(id);
                    return (
                      <div key={id} className="flex items-center justify-between py-1.5">
                        <span className="text-sm text-foreground">{label}</span>
                        {on ? (
                          <span className="inline-flex items-center gap-1.5 text-xs text-accent"><ShieldCheck className="h-3.5 w-3.5" /> Accessible</span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldOff className="h-3.5 w-3.5" /> Restricted</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={reset}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl border border-border text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Use a different keycard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}