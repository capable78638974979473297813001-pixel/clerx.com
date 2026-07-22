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
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-sm font-semibold text-silver">
            {employee.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-[15px] font-medium text-silver">
              {employee.name} <span className="text-muted-foreground">· {employee.role}</span>
            </div>
            <button onClick={copyCode} className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm tracking-[0.15em] text-amber">
              {employee.code}
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${active ? 'bg-amber/10 text-amber' : 'bg-white/5 text-muted-foreground'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-amber' : 'bg-muted-foreground'}`} />
            {active ? 'Active' : 'Revoked'}
          </span>
          <button
            onClick={() => onRevoke(employee)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs text-muted-foreground transition-colors hover:border-amber/40 hover:text-amber"
          >
            <Ban className="h-3.5 w-3.5" /> {active ? 'Revoke' : 'Restore'}
          </button>
          <button
            onClick={() => onDelete(employee)}
            className="inline-flex h-8 items-center justify-center rounded-lg border border-white/10 px-2.5 text-muted-foreground transition-colors hover:border-red-400/40 hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-white/5 pt-4">
        {tools.map((t) => {
          const on = employee.tools?.includes(t.id);
          return (
            <button
              key={t.id}
              onClick={() => onToggle(employee, t.id)}
              className={`rounded-full border px-3 py-1 text-[11px] capitalize transition-colors ${
                on ? 'border-amber/40 bg-amber/10 text-amber' : 'border-white/10 text-muted-foreground/60'
              }`}
            >
              {t.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}