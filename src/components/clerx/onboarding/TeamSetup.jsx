import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

function makeCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return 'CLERX-' + Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export default function TeamSetup({ connectedTools, employees, setEmployees }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const add = () => {
    if (!name.trim()) return;
    setEmployees((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        role: role.trim() || 'Team',
        code: makeCode(),
        access: Object.fromEntries(connectedTools.map((t) => [t, true])),
      },
    ]);
    setName('');
    setRole('');
  };

  const toggleAccess = (id, tool) =>
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, access: { ...e.access, [tool]: !e.access[tool] } } : e))
    );

  const remove = (id) => setEmployees((prev) => prev.filter((e) => e.id !== id));

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Step 02</span>
      <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-silver sm:text-4xl">
        Issue the keycards.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        Add your people. Each gets a code and access to only the tools you toggle on.
      </p>

      <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Full name"
          className="h-12 flex-1 rounded-xl border border-white/10 bg-white/[0.02] px-4 text-sm text-silver placeholder:text-muted-foreground/70 focus:border-amber/40 focus:outline-none"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Role"
          className="h-12 flex-1 rounded-xl border border-white/10 bg-white/[0.02] px-4 text-sm text-silver placeholder:text-muted-foreground/70 focus:border-amber/40 focus:outline-none"
        />
        <button
          onClick={add}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber px-6 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" /> Issue
        </button>
      </div>

      <div className="mt-10 space-y-4">
        {employees.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">No keycards issued yet.</p>
            <p className="mt-1 text-xs text-muted-foreground/70">Add your first team member above.</p>
          </div>
        )}
        {employees.map((e, i) => (
          <div key={e.id} className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-transparent p-5">
            <span className="absolute left-0 top-0 h-full w-1 bg-amber/70" />
            <div className="flex items-start justify-between gap-4 pl-2">
              <div>
                <div className="text-[15px] font-semibold text-silver">{e.name}</div>
                <div className="text-xs text-muted-foreground">{e.role}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Access code</div>
                <div className="font-mono text-lg font-semibold tracking-[0.15em] text-amber">{e.code}</div>
              </div>
              <button onClick={() => remove(e.id)} className="text-muted-foreground/50 transition-colors hover:text-red-400">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 pl-2">
              {connectedTools.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleAccess(e.id, t)}
                  className={`rounded-full border px-3 py-1 text-[11px] capitalize transition-colors ${
                    e.access[t]
                      ? 'border-amber/40 bg-amber/10 text-amber'
                      : 'border-white/10 bg-transparent text-muted-foreground/60'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}