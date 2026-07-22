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
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-accent">Issue a new keycard</div>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Full name"
          className="h-11 flex-1 rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Role"
          className="h-11 flex-1 rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
        />
        <button
          onClick={submit}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" /> Issue
        </button>
      </div>
    </div>
  );
}