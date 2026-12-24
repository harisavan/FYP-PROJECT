import { useMemo, useState } from 'react';
import { addCrew, doneWeekOf, openTasksOf, setCrewActive, updateCrew, useOps } from '@/data/opsStore';
import CrewForm from '@/components/admin/CrewForm';
import { IconCheckCircle } from '@/components/auth/AuthIcons';
import { IconPlus, IconSearch, IconUserCog, IconWrench } from '@/components/citizen/CitizenIcons';
import { PageHeader, StatTile } from '@/components/shared/SharedUi';

const chip = (active) =>
  `rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
    active ? 'border-brand-violet/50 bg-brand-violet/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white'
  }`;
const TYPE_FILTERS = [
  { key: 'all', label: 'All types' },
  { key: 'Repair', label: 'Repair' },
  { key: 'Sanitation', label: 'Sanitation' },
];
const STATUS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'inactive', label: 'Inactive' },
];

export default function CrewManagementPage() {
  const ops = useOps();
  const [typeF, setTypeF] = useState('all');
  const [statusF, setStatusF] = useState('all');
  const [query, setQuery] = useState('');
  const [panel, setPanel] = useState(null); // null | { mode: 'create' } | { mode: 'edit', id }
  const [confirmId, setConfirmId] = useState(null);
  const [notice, setNotice] = useState('');

  const crews = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ops.crews.filter(
      (c) =>
        (typeF === 'all' || c.type === typeF) &&
        (statusF === 'all' || (statusF === 'active') === c.active) &&
        (!q || [c.name, c.email, c.crewName, c.id].some((v) => v.toLowerCase().includes(q)))
    );
  }, [ops.crews, typeF, statusF, query]);

  const editing = panel?.mode === 'edit' ? ops.crews.find((c) => c.id === panel.id) : null;
  const countActive = (t) => ops.crews.filter((c) => c.active && c.type === t).length;

  const create = (values) => {
    const res = addCrew(values);
    if (!res.error) {
      setPanel(null);
      setNotice(`The account for ${res.crew.name} (${res.crew.crewName}) was created.`);
    }
    return res;
  };
  const save = (values) => {
    const res = updateCrew(panel.id, values);
    if (!res.error) {
      setPanel(null);
      setNotice('The account was updated.');
    }
    return res;
  };
  const deactivate = (c) => {
    setCrewActive(c.id, false);
    setConfirmId(null);
    setNotice(`${c.crewName} is deactivated. It cannot log in or receive new tasks.`);
  };
  const activate = (c) => {
    setCrewActive(c.id, true);
    setNotice(`${c.crewName} is active again.`);
  };

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Accounts"
        title="Crew Management"
        subtitle="Create and maintain Repair and Sanitation crew accounts. Repair crews receive Pothole and Crack hazards, Sanitation crews receive Garbage."
        actions={
          <button
            type="button"
            onClick={() => {
              setPanel({ mode: 'create' });
              setNotice('');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-hero-cta px-4 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
          >
            <IconPlus className="h-3.5 w-3.5" /> Add crew account
          </button>
        }
      />

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Crew summary">
        <StatTile label="Accounts" value={ops.crews.length} note={`${ops.crews.filter((c) => c.active).length} active`} icon={<IconUserCog className="h-4 w-4" />} tone="violet" />
        <StatTile label="Repair crews" value={countActive('Repair')} note="active" icon={<IconWrench className="h-4 w-4" />} tone="cyan" />
        <StatTile label="Sanitation crews" value={countActive('Sanitation')} note="active" icon={<IconWrench className="h-4 w-4" />} tone="magenta" />
        <StatTile label="Open tasks" value={ops.workOrders.filter((w) => w.status !== 'Completed').length} note="across all crews" icon={<IconWrench className="h-4 w-4" />} tone="green" />
      </section>

      {notice && (
        <p className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100" role="status">
          <IconCheckCircle className="h-5 w-5 shrink-0 text-emerald-300" /> {notice}
        </p>
      )}

      {panel && (
        <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="panel-title">
          <h2 id="panel-title" className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
            {panel.mode === 'create' ? 'Add crew account' : `Edit ${editing?.name ?? 'account'}`}
          </h2>
          <CrewForm
            key={panel.mode + (panel.id ?? '')}
            mode={panel.mode}
            initial={editing ?? undefined}
            typeLocked={Boolean(editing) && openTasksOf(editing.crewName, ops) > 0}
            onSubmit={panel.mode === 'create' ? create : save}
            onCancel={() => setPanel(null)}
          />
        </section>
      )}

      <section className="dash-glass-card flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between" aria-label="Filters">
        <div className="flex flex-wrap gap-2">
          {TYPE_FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setTypeF(f.key)} aria-pressed={typeF === f.key} className={chip(typeF === f.key)}>
              {f.label}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px self-center bg-white/10 sm:block" />
          {STATUS_FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setStatusF(f.key)} aria-pressed={statusF === f.key} className={chip(statusF === f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search crew accounts</span>
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, e-mail or crew"
            className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-2.5 pl-10 pr-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
          />
        </label>
      </section>

      {crews.length === 0 ? (
        <div className="dash-glass-card rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-white">No crew accounts match your filters</p>
        </div>
      ) : (
        <section className="grid gap-4 md:grid-cols-2" aria-label="Crew accounts">
          {crews.map((c) => {
            const open = openTasksOf(c.crewName, ops);
            return (
              <article key={c.id} className={`dash-glass-card rounded-2xl p-5 ${c.active ? '' : 'opacity-75'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold text-white">{c.crewName}</h2>
                    <p className="text-sm text-[#d6d2e2]">Lead: {c.name}</p>
                    <p className="font-mono text-[11px] text-[#8f8a9f]">{c.id}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${c.type === 'Repair' ? 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan' : 'border-brand-magenta/30 bg-brand-magenta/10 text-fuchsia-300'}`}>{c.type}</span>
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${c.active ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-white/15 bg-white/[0.05] text-[#a9a4b8]'}`}>{c.active ? 'Active' : 'Inactive'}</span>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">E-mail</dt>
                    <dd className="mt-0.5 break-all text-[#e7e4ef]">{c.email}</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">Phone</dt>
                    <dd className="mt-0.5 text-[#e7e4ef]">{c.phone || '-'}</dd>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">Open tasks</dt>
                    <dd className="mt-0.5 text-xl font-extrabold text-white">{open}</dd>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">Done (7 days)</dt>
                    <dd className="mt-0.5 text-xl font-extrabold text-emerald-300">{doneWeekOf(c.crewName, ops)}</dd>
                  </div>
                </dl>

                {confirmId === c.id ? (
                  <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3" role="alertdialog" aria-label={`Confirm deactivation of ${c.crewName}`}>
                    <p className="text-sm font-semibold text-white">Deactivate {c.crewName}?</p>
                    <p className="mt-1 text-xs text-red-100/80">
                      The crew will not be able to log in or receive new tasks.
                      {open > 0 ? ` Its ${open} open task${open > 1 ? 's' : ''} stay assigned until you reassign them.` : ''}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => deactivate(c)} className="flex-1 rounded-lg bg-red-500 px-3 py-2 font-mono text-xs font-semibold text-white hover:bg-red-400">
                        Yes, deactivate
                      </button>
                      <button type="button" onClick={() => setConfirmId(null)} className="flex-1 rounded-lg border border-white/[0.15] px-3 py-2 font-mono text-xs font-semibold text-white hover:bg-white/[0.08]">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPanel({ mode: 'edit', id: c.id });
                        setNotice('');
                      }}
                      className="flex-1 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
                    >
                      Edit
                    </button>
                    {c.active ? (
                      <button type="button" onClick={() => setConfirmId(c.id)} className="flex-1 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 font-mono text-xs font-semibold text-red-300 hover:bg-red-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400/60">
                        Deactivate
                      </button>
                    ) : (
                      <button type="button" onClick={() => activate(c)} className="flex-1 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 font-mono text-xs font-semibold text-emerald-300 hover:bg-emerald-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60">
                        Activate
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}