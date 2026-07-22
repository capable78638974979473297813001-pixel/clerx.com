import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import EmployeeForm from '@/components/dashboard/EmployeeForm';
import EmployeeRow from '@/components/dashboard/EmployeeRow';

const TOOLS = [
  { id: 'slack', name: 'Slack' },
  { id: 'notion', name: 'Notion' },
  { id: 'drive', name: 'Drive' },
  { id: 'gmail', name: 'Gmail' },
];

export default function Dashboard() {
  const [employees, setEmployees] = useState(null);

  const load = async () => {
    const list = await base44.entities.Employee.list('-created_date', 200);
    setEmployees(list);
  };

  useEffect(() => { load(); }, []);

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
    <div className="min-h-screen bg-obsidian text-silver">
      {/* header */}
      <header className="border-b border-white/5">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber" />
            <span className="font-heading text-sm font-semibold tracking-[0.25em] text-silver">CLERX</span>
            <span className="ml-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Admin</span>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-silver">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-silver">Team access</h1>
        <p className="mt-2 text-sm text-muted-foreground">Issue keycards, set what each person can reach, revoke when they leave.</p>

        {/* stats */}
        <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/5">
          <div className="bg-obsidian-soft px-6 py-5">
            <div className="font-mono text-2xl text-silver">{employees?.length ?? '—'}</div>
            <div className="mt-1 text-xs text-muted-foreground">Keycards issued</div>
          </div>
          <div className="bg-obsidian-soft px-6 py-5">
            <div className="font-mono text-2xl text-amber">{activeCount}</div>
            <div className="mt-1 text-xs text-muted-foreground">Active</div>
          </div>
          <div className="bg-obsidian-soft px-6 py-5">
            <div className="font-mono text-2xl text-silver">{TOOLS.length}</div>
            <div className="mt-1 text-xs text-muted-foreground">Sources connected</div>
          </div>
        </div>

        <div className="mt-10">
          <EmployeeForm onAdd={add} tools={TOOLS} />
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-silver">Team members</h2>
            <span className="text-xs text-muted-foreground">{employees?.length ?? 0} total</span>
          </div>

          {employees === null ? (
            <div className="rounded-xl border border-white/8 bg-white/[0.02] px-6 py-12 text-center text-sm text-muted-foreground">Loading…</div>
          ) : employees.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 px-6 py-16 text-center">
              <p className="text-sm text-muted-foreground">No keycards issued yet.</p>
              <p className="mt-1 text-xs text-muted-foreground/70">Add your first team member above.</p>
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