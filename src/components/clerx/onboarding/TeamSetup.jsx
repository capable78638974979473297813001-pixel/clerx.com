import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

function makeCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return 'CLERX-' + Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export default function TeamSetup({ connectedTools, employees, setEmployees }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const add = () => {
    if (!name.trim()) return;
    const entry = {
      id: crypto.randomUUID(),
      name: name.trim(),
      role: role.trim() || 'Team',
      code: makeCode(),
      access: Object.fromEntries(connectedTools.map((t) => [t, true])),
    };
    setEmployees((prev) => [...prev, entry]);
    setName('');
    setRole('');
  };

  const toggleAccess = (id, tool) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, access: { ...e.access, [tool]: !e.access[tool] } } : e))
    );
  };

  const remove = (id) => setEmployees((prev) => prev.filter((e) => e.id !== id));

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-silver">Add your team</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Each person gets an access code. Toggle what Clerx can answer from for them.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Employee name"
          className="h-11 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-silver placeholder:text-muted-foreground focus:border-amber/40 focus:outline-none"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Role (e.g. Ops)"
          className="h-11 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-silver placeholder:text-muted-foreground focus:border-amber/40 focus:outline-none"
        />
        <button
          onClick={add}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-amber px-5 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      <div className="mt-8 space-y-3">
        {employees.length === 0 && (
          <p className="text-sm text-muted-foreground">No one added yet.</p>
        )}
        {employees.map((e) => (
          <div key={e.id} className="rounded-xl border border-white/8 bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-silver">{e.name} <span className="text-muted-foreground">· {e.role}</span></div>
                <div className="mt-1 font-mono text-amber">{e.code}</div>
              </div>
              <button onClick={() => remove(e.id)} className="text-muted-foreground transition-colors hover:text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {connectedTools.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleAccess(e.id, t)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] capitalize transition-colors ${
                    e.access[t]
                      ? 'border-amber/30 bg-amber/[0.08] text-amber'
                      : 'border-white/10 bg-white/[0.02] text-muted-foreground'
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