import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { TYPE_LABEL, TYPE_LIST } from '@/data/adminMockData';
import { isOpen, isoDate, readyToAssign, useOps } from '@/data/opsStore';
import NewWorkOrderPanel from '@/components/admin/NewWorkOrderPanel';
import { TypePill } from '@/components/admin/AdminUi';
import { IconChevronLeft, IconChevronRight, IconClipboardCheck, IconClock, IconPlus, IconSearch, IconWrench } from '@/components/citizen/CitizenIcons';
import { PageHeader, SeverityPill, StatTile, StatusPill } from '@/components/shared/SharedUi';

const PAGE_SIZE = 8;
const STATUS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'Assigned', label: 'Assigned' },
  { key: 'InProgress', label: 'In Progress' },
  { key: 'Completed', label: 'Completed' },
];
const chip = (active) =>
  `rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
    active ? 'border-brand-violet/50 bg-brand-violet/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white'
  }`;
const selectCls = 'rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-2.5 pl-3 pr-8 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20';

const fmtDue = (iso) => {
  if (iso === isoDate(0)) return 'Today';
  if (iso === isoDate(1)) return 'Tomorrow';
  if (iso === isoDate(-1)) return 'Yesterday';
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};
const createdLabel = (d) => (d === 0 ? 'Today' : d === 1 ? '1 day ago' : `${d} days ago`);

export default function WorkOrdersPage() {
  const ops = useOps();
  const [showNew, setShowNew] = useState(false);
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');
  const [crew, setCrew] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const today = isoDate(0);
  const overdue = (w) => isOpen(w) && w.dueDate < today;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ops.workOrders
      .filter(
        (w) =>
          (status === 'all' || w.status === status) &&
          (type === 'all' || w.type === type) &&
          (crew === 'all' || w.crew === crew) &&
          (!q || [w.id, w.hazardId, w.location, w.crew].some((v) => v.toLowerCase().includes(q)))
      )
      .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)) || (isOpen(a) ? a.dueDate.localeCompare(b.dueDate) : a.createdDaysAgo - b.createdDaysAgo));
  }, [ops.workOrders, status, type, crew, query]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  useEffect(() => setPage(1), [status, type, crew, query]);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const open = ops.workOrders.filter(isOpen).length;
  const late = ops.workOrders.filter(overdue).length;
  const ready = readyToAssign(ops).length;
  const doneWeek = ops.workOrders.filter((w) => w.status === 'Completed' && w.createdDaysAgo <= 6).length;

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Dispatch"
        title="Work Orders"
        subtitle="Assign verified hazards to a crew and follow each order until the crew closes it with photo proof."
        actions={
          <button
            type="button"
            onClick={() => setShowNew((v) => !v)}
            aria-expanded={showNew}
            className="inline-flex items-center gap-2 rounded-xl bg-hero-cta px-4 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
          >
            <IconPlus className="h-3.5 w-3.5" /> New work order
          </button>
        }
      />

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Work order summary">
        <StatTile label="Open orders" value={open} note="assigned or in progress" icon={<IconWrench className="h-4 w-4" />} tone="violet" />
        <StatTile label="Overdue" value={late} note="past the due date" icon={<IconClock className="h-4 w-4" />} tone="magenta" />
        <StatTile label="Ready to assign" value={ready} note="verified, no work order yet" icon={<IconClipboardCheck className="h-4 w-4" />} tone="cyan" />
        <StatTile label="Completed (7 days)" value={doneWeek} note="closed with crew proof" icon={<IconClipboardCheck className="h-4 w-4" />} tone="green" />
      </section>

      {showNew && <NewWorkOrderPanel onClose={() => setShowNew(false)} />}

      <section className="dash-glass-card space-y-4 rounded-2xl p-4 sm:p-5" aria-label="Filters">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setStatus(f.key)} aria-pressed={status === f.key} className={chip(status === f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="relative block">
            <span className="sr-only">Search work orders</span>
            <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order, hazard, place or crew"
              className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-2.5 pl-10 pr-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
            />
          </label>
          <label className="block">
            <span className="sr-only">Hazard type</span>
            <select value={type} onChange={(e) => setType(e.target.value)} className={`${selectCls} w-full`}>
              <option value="all" className="bg-[#1d1c22]">
                All hazard types
              </option>
              {TYPE_LIST.map((t) => (
                <option key={t} value={t} className="bg-[#1d1c22]">
                  {TYPE_LABEL[t]}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Crew</span>
            <select value={crew} onChange={(e) => setCrew(e.target.value)} className={`${selectCls} w-full`}>
              <option value="all" className="bg-[#1d1c22]">
                All crews
              </option>
              {ops.crews.map((c) => (
                <option key={c.id} value={c.crewName} className="bg-[#1d1c22]">
                  {c.crewName}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="font-mono text-[11px] text-[#8f8a9f]" aria-live="polite">
          Showing {rows.length} of {ops.workOrders.length} work orders
        </p>
      </section>

      {rows.length === 0 ? (
        <div className="dash-glass-card rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-white">No work orders match your filters</p>
          <p className="mt-1 text-sm text-[#a9a4b8]">Change the filters or create a new work order.</p>
        </div>
      ) : (
        <div className="dash-glass-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <caption className="sr-only">Work orders, open orders first</caption>
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                  {['Work order', 'Hazard', 'Location', 'Crew', 'Priority', 'Due', 'Status'].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {visible.map((w) => (
                  <tr key={w.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-4 py-3.5">
                      <p className="font-mono text-xs font-semibold text-brand-cyan">{w.id}</p>
                      <p className="mt-0.5 text-[11px] text-[#8f8a9f]">Created {createdLabel(w.createdDaysAgo)}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Link to={ROUTES.ADMIN_HAZARD_DETAIL.replace(':id', w.hazardId)} className="font-mono text-xs font-semibold text-white hover:text-brand-cyan hover:underline">
                        #{w.hazardId}
                      </Link>
                      <div className="mt-1">
                        <TypePill type={w.type} />
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold text-white">{w.location}</p>
                      <p className="text-xs text-[#8f8a9f]">{w.sector}</p>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#e7e4ef]">{w.crew}</td>
                    <td className="px-4 py-3.5">
                      <SeverityPill level={w.priority} />
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-[#e7e4ef]">{fmtDue(w.dueDate)}</p>
                      {overdue(w) && <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-red-300">Overdue</p>}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill status={w.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {rows.length > PAGE_SIZE && (
        <nav className="flex items-center justify-between" aria-label="Pagination">
          <p className="font-mono text-[11px] text-[#8f8a9f]">
            Page {page} of {pages}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} aria-label="Next page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}