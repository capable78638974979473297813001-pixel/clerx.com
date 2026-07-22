import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const LABELS = { slack: 'Slack', notion: 'Notion', drive: 'Drive', gmail: 'Gmail' };

export default function TeamSetup({ connectedTools, employees, onAdd, onToggle, onRemove }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const add = async () => {
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    await onAdd(name.trim(), role.trim() || 'Team', connectedTools);
    setSubmitting(false);
    setName('');
    setRole('');
  };

  return (
    <div>
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber">§ 02 — Team</span>
      <h2 className="mt-5 font-heading text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
        Issue the keycards.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/55">
        Add your people. Each gets a code and access to only the tools you toggle on. Codes save as you go — your team can use them in the portal right away.
      </p>

      <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Full name"
          className="h-12 flex-1 rounded-xl border border-ink/10 bg-card px-4 text-sm text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Role (optional)"
          className="h-12 flex-1 rounded-xl border border-ink/10 bg-card px-4 text-sm text-ink placeholder:text-ink/30 focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/15"
        />
        <button
          onClick={add}
          disabled={submitting || !name.trim()}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-medium text-paper transition-all hover:bg-amber disabled:opacity-40 disabled:hover:bg-ink"
        >
          <Plus className="h-4 w-4" /> {submitting ? 'Issuing…' : 'Issue'}
        </button>
      </div>

      <div className="mt-10 space-y-4">
        {employees.length === 0 && (
          <div className="rounded-2xl border border-dashed border-ink/15 bg-card/50 px-6 py-12 text-center">
            <p className="font-heading text-lg text-ink/70">No keycards issued yet.</p>
            <p className="mt-1 text-xs text-ink/40">Add your first team member above.</p>
          </div>
        )}
        {employees.map((e) => (
          <div key={e.id} className="relative overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sm">
            <span className="absolute left-0 top-0 h-full w-1 bg-amber" />
            <div className="p-5 pl-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-heading text-[15px] font-semibold text-ink">{e.name}</div>
                  <div className="text-xs text-ink/45">{e.role}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Access code</div>
                  <div className="font-mono text-base tracking-[0.12em] text-amber">{e.code}</div>
                </div>
                <button onClick={() => onRemove(e)} className="text-ink/30 transition-colors hover:text-red-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
                {connectedTools.map((t) => {
                  const on = e.tools?.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => onToggle(e, t)}
                      className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                        on ? 'border-amber/40 bg-amber/10 text-amber' : 'border-ink/10 text-ink/40 hover:border-ink/30'
                      }`}
                    >
                      {LABELS[t] || t}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}