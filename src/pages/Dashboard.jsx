import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import Wordmark from '@/components/clerx/Wordmark';
import EmployeeForm from '@/components/dashboard/EmployeeForm';
import EmployeeRow from '@/components/dashboard/EmployeeRow';

const TOOLS = [
  { id: 'slack', name: 'Slack' },
  { id: 'notion', name: 'Notion' },
  { id: 'drive', name: 'Drive' },
  { id: 'gmail', name: 'Gmail' },
];

export default function Dashboard() {
  const [employees, setEmployees] = React.useState(null);

  const load = async () => {
    const list = await base44.entities.Employee.list('-created_date', 200);
    setEmployees(list);
  };

  React.useEffect(() => { load(); }, []);

  const add = async (data) => {
    await base44.entities.Employee.create(data);
    await load();
  };

  const toggle = async (emp, toolId) => {
    const tools = emp.tools?.includes(toolId)
      ? emp.tools.filter((t) => t !== toolId)
      : [...(emp.tools || []), toolId];
    await base44.entities.Employee.update(emp.id, { tools });
    await load();
  };

  const revoke = async (emp) => {
    await base44.entities.Employee.update(emp.id, { status: emp.status === 'active' ? 'revoked' : 'active' });
    await load();
  };

  const remove = async (emp) => {
    await base44.entities.Employee.delete(emp.id);
    await load();
  };

  const activeCount = employees?.filter((e) => e.status === 'active').length ?? 0;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <Wordmark />
            <span className="hidden h-4 w-px bg-ink/10 sm:inline-block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40 sm:inline">Console</span>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-ink/45 transition-colors hover:text-amber">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40">
          <span className="h-px w-8 bg-amber" />
          Team access
        </div>
        <h1 className="font-heading text-4xl font-semibold tracking-[-0.02em] text-ink">Keycards</h1>
        <p className="mt-2 text-sm text-ink/55">Issue keycards, set what each person can reach, revoke when they leave.</p>

        {/* Stat strip */}
        <div className="mt-8 flex divide-x divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-card">
          <div className="flex-1 px-6 py-5">
            <div className="font-heading text-3xl font-semibold text-ink">{employees?.length ?? '—'}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Issued</div>
          </div>
          <div className="flex-1 px-6 py-5">
            <div className="font-heading text-3xl font-semibold text-amber">{activeCount}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Active</div>
          </div>
          <div className="flex-1 px-6 py-5">
            <div className="font-heading text-3xl font-semibold text-ink">{TOOLS.length}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Sources</div>
          </div>
        </div>

        <div className="mt-8">
          <EmployeeForm onAdd={add} tools={TOOLS} />
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/45">Team members</h2>
            <span className="text-xs text-ink/40">{employees?.length ?? 0} total</span>
          </div>

          {employees === null ? (
            <div className="rounded-2xl border border-ink/10 bg-card px-6 py-12 text-center text-sm text-ink/45">Loading…</div>
          ) : employees.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-card/50 px-6 py-16 text-center">
              <p className="font-heading text-lg text-ink/70">No keycards issued yet.</p>
              <p className="mt-1 text-xs text-ink/40">Add your first team member above.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {employees.map((e) => (
                <EmployeeRow key={e.id} employee={e} tools={TOOLS} onToggle={toggle} onRevoke={revoke} onDelete={remove} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}