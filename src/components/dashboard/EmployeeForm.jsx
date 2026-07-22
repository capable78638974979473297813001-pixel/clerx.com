import React, { useState } from 'react';
import { Plus } from 'lucide-react';

function makeCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return 'CLERX-' + Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export default function EmployeeForm({ onAdd, tools }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const submit = () => {
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      role: role.trim() || 'Team',
      code: makeCode(),
      tools: tools.map((t) => t.id),
      status: 'active',
    });
    setName('');
    setRole('');
  };

  return (
    <div className="rounded-2xl border border-ink/10 bg-card p-5 shadow-sm">
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-amber">Issue a new keycard</div>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Full name"
          className="h-11 flex-1 rounded-xl border border-ink/10 bg-paper px-4 text-sm text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Role (optional)"
          className="h-11 flex-1 rounded-xl border border-ink/10 bg-paper px-4 text-sm text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
        />
        <button
          onClick={submit}
          disabled={!name.trim()}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-medium text-paper transition-all hover:bg-amber disabled:opacity-30"
        >
          <Plus className="h-4 w-4" /> Issue
        </button>
      </div>
    </div>
  );
}