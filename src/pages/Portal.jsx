import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck, ShieldOff } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import Chat from '@/components/clerx/Chat';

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

      <main className="mx-auto flex max-w-2xl flex-col px-6 py-20">
        <div className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
          <span className="h-px w-8 bg-accent" />
          Employee portal
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">Enter your keycard.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Use the name and code your admin issued you.</p>

        {status !== 'found' ? (
          <form onSubmit={submit} className="mx-auto mt-10 w-full max-w-md space-y-4">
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
          <div className="mt-10 w-full">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                  {employee.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-foreground">{employee.name}</div>
                  <div className="text-xs text-muted-foreground">{employee.role} · {employee.code}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(TOOL_LABELS).map(([id, label]) =>
                    employee.tools?.includes(id) ? (
                      <span key={id} className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] text-accent">
                        <ShieldCheck className="h-3 w-3" /> {label}
                      </span>
                    ) : null
                  )}
                </div>
                <button
                  onClick={reset}
                  className="inline-flex h-8 items-center rounded-lg border border-border px-3 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Sign out
                </button>
              </div>
            </div>

            <Chat employee={employee} />
          </div>
        )}
      </main>
    </div>
  );
}