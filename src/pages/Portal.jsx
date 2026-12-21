import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { TOOLS } from '@/lib/tools';
import Wordmark from '@/components/clerx/Wordmark';
import Chat from '@/components/clerx/Chat';

// Keep the unlocked keycard for the browser session so a refresh (or an
// accidental tab close) doesn't force the employee to sign in again.
const SESSION_KEY = 'clerx.keycard';

function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    const emp = raw ? JSON.parse(raw) : null;
    return emp?.code && emp?.name && emp.status === 'active' ? emp : null;
  } catch {
    return null;
  }
}

export default function Portal() {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(() => (readSession() ? 'found' : 'idle'));
  const [employee, setEmployee] = useState(() => readSession());
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    setStatus('loading');
    setError('');
    setEmployee(null);
    try {
      const normalized = code.trim().toUpperCase().replace(/\s+/g, '');
      const matches = await base44.entities.Employee.filter({ code: normalized }, '-created_date', 5);
      const match = matches.find((m) => m.name.toLowerCase() === name.trim().toLowerCase());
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
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(match));
      setEmployee(match);
      setStatus('found');
    } catch {
      setStatus('error');
      setError('Something went wrong. Try again.');
    }
  };

  const reset = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setStatus('idle');
    setEmployee(null);
    setName('');
    setCode('');
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Wordmark />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">Employee Portal</span>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-ink/45 transition-colors hover:text-amber">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Link>
        </div>
      </header>

      {status !== 'found' ? (
        <main className="mx-auto flex max-w-md flex-col px-6 py-24">
          <div className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40">
            <span className="h-px w-8 bg-amber" />
            Employee sign-in
          </div>
          <h1 className="font-heading text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            Drop your <span className="italic text-amber">keycard.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/55">
            Use the name and code your admin issued you. Clerx opens up to exactly what you're allowed to see.
          </p>

          <form onSubmit={submit} className="mt-10 space-y-5">
            <div>
              <label htmlFor="portal-name" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Full name</label>
              <input
                id="portal-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                autoComplete="name"
                autoFocus
                className="h-12 w-full rounded-xl border border-ink/10 bg-card px-4 text-sm text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
              />
            </div>
            <div>
              <label htmlFor="portal-code" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Access code</label>
              <input
                id="portal-code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase().replace(/\s+/g, ''))}
                placeholder="CLERX-XXXX"
                autoComplete="one-time-code"
                autoCapitalize="characters"
                spellCheck={false}
                className="h-12 w-full rounded-xl border border-ink/10 bg-card px-4 font-mono text-sm tracking-[0.15em] text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
              />
            </div>

            {status === 'error' && (
              <p className="rounded-xl border border-red-300/40 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading' || !name.trim() || !code.trim()}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-medium text-paper transition-all hover:bg-amber disabled:opacity-30"
            >
              <KeyRound className="h-4 w-4" />
              {status === 'loading' ? 'Verifying…' : 'Unlock access'}
            </button>
          </form>
        </main>
      ) : (
        <main className="mx-auto max-w-6xl px-6 py-10">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Identity rail */}
            <aside className="lg:sticky lg:top-8 lg:self-start">
              <div className="overflow-hidden rounded-3xl border border-ink/10 bg-card shadow-sm">
                <div className="border-b border-ink/10 bg-amber/5 px-6 py-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">Keycard</div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper font-heading text-lg font-semibold">
                      {employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-heading text-lg font-semibold text-ink">{employee.name}</div>
                      <div className="text-xs text-ink/50">{employee.role}</div>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Code</div>
                  <div className="mt-1 font-mono text-base tracking-[0.15em] text-ink">{employee.code}</div>
                </div>
                <div className="border-t border-ink/10 px-6 py-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Access</div>
                  <div className="space-y-2">
                    {TOOLS.map(({ id, name: label }) => {
                      const on = employee.tools?.includes(id);
                      return (
                        <div key={id} className="flex items-center justify-between">
                          <span className="text-sm text-ink/70">{label}</span>
                          {on ? (
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-amber">
                              <ShieldCheck className="h-3.5 w-3.5" /> Open
                            </span>
                          ) : (
                            <span className="text-[11px] text-ink/30">Locked</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="border-t border-ink/10 px-6 py-4">
                  <button
                    onClick={reset}
                    className="text-xs text-ink/45 transition-colors hover:text-amber"
                  >
                    Use a different keycard →
                  </button>
                </div>
              </div>
            </aside>

            {/* Chat */}
            <div>
              <Chat employee={employee} />
            </div>
          </div>
        </main>
      )}
    </div>
  );
}