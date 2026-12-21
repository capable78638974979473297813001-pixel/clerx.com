import React from 'react';
import { Copy, Trash2, Ban, Check } from 'lucide-react';

export default function EmployeeRow({ employee, tools, onToggle, onRevoke, onDelete }) {
  const active = employee.status === 'active';
  const [copied, setCopied] = React.useState(false);

  const copyCode = () => {
    navigator.clipboard?.writeText(employee.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sm transition-shadow hover:shadow-md">
      <span className={`absolute left-0 top-0 h-full w-1 ${active ? 'bg-amber' : 'bg-ink/20'}`} />
      <div className="p-5 pl-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/5 font-heading text-sm font-semibold text-ink">
              {employee.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-heading text-[15px] font-semibold text-ink">{employee.name}</div>
              <div className="text-xs text-ink/45">{employee.role}</div>
            </div>
          </div>

          <button onClick={copyCode} aria-label={`Copy access code for ${employee.name}`} className="group flex items-center gap-2 rounded-lg border border-ink/10 bg-paper px-3 py-2 transition-colors hover:border-amber">
            <span className="font-mono text-sm tracking-[0.12em] text-amber">{employee.code}</span>
            {copied ? <Check className="h-3.5 w-3.5 text-amber" /> : <Copy className="h-3.5 w-3.5 text-ink/40 group-hover:text-amber" />}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => {
              const on = employee.tools?.includes(t.id);
              return (
                <button
                  key={t.id}
                  onClick={() => onToggle(employee, t.id)}
                  title={on ? `Revoke ${t.name} access` : `Grant ${t.name} access`}
                  aria-pressed={on}
                  className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                    on ? 'border-amber/40 bg-amber/10 text-amber' : 'border-ink/10 text-ink/40 hover:border-ink/30'
                  }`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${active ? 'bg-amber/10 text-amber' : 'bg-ink/5 text-ink/40'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-amber' : 'bg-ink/30'}`} />
              {active ? 'Active' : 'Revoked'}
            </span>
            <button
              onClick={() => onRevoke(employee)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-ink/10 px-3 text-xs text-ink/45 transition-colors hover:border-amber hover:text-amber"
            >
              <Ban className="h-3.5 w-3.5" /> {active ? 'Revoke' : 'Restore'}
            </button>
            <button
              onClick={() => onDelete(employee)}
              aria-label={`Delete ${employee.name}`}
              title={`Delete ${employee.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ink/10 text-ink/45 transition-colors hover:border-red-400 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}