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
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-sm font-semibold text-foreground">
            {employee.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="text-[15px] font-medium text-foreground">
              {employee.name} <span className="text-muted-foreground">· {employee.role}</span>
            </div>
            <button onClick={copyCode} className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm tracking-[0.15em] text-accent">
              {employee.code}
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${active ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-accent' : 'bg-muted-foreground'}`} />
            {active ? 'Active' : 'Revoked'}
          </span>
          <button
            onClick={() => onRevoke(employee)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Ban className="h-3.5 w-3.5" /> {active ? 'Revoke' : 'Restore'}
          </button>
          <button
            onClick={() => onDelete(employee)}
            className="inline-flex h-8 items-center justify-center rounded-lg border border-border px-2.5 text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
        {tools.map((t) => {
          const on = employee.tools?.includes(t.id);
          return (
            <button
              key={t.id}
              onClick={() => onToggle(employee, t.id)}
              className={`rounded-full border px-3 py-1 text-[11px] capitalize transition-colors ${
                on ? 'border-accent/40 bg-accent/10 text-accent' : 'border-border text-muted-foreground/60'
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