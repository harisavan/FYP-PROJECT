import { useEffect, useMemo, useState } from 'react';
import { COMPLETED_TASKS } from '@/data/crewMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import { IconChevronLeft, IconChevronRight, IconClipboardCheck, IconClock, IconDownload, IconSearch } from '@/components/citizen/CitizenIcons';
import { PageHeader, SeverityPill, StatTile, StatusPill } from '@/components/shared/SharedUi';

const PAGE_SIZE = 5;
const RANGES = [
  { key: 7, label: 'Last 7 days' },
  { key: 30, label: 'Last 30 days' },
  { key: 90, label: 'Last 90 days' },
];
const TYPES = [
  { key: 'all', label: 'All types' },
  { key: 'pothole', label: 'Pothole' },
  { key: 'crack', label: 'Crack' },
];
const chip = (active) =>
  `rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
    active ? 'border-brand-violet/50 bg-brand-violet/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white'
  }`;

const minutes = (d) => {
  const h = /(\d+)h/.exec(d);
  const m = /(\d+)m/.exec(d);
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
};

export default function CompletedTasksPage() {
  const [range, setRange] = useState(30);
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPLETED_TASKS.filter(
      (t) => t.daysAgo <= range && (type === 'all' || t.type === type) && (!q || [t.id, t.hazardId, t.title, t.location].some((v) => v.toLowerCase().includes(q)))
    );
  }, [range, type, query]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  useEffect(() => setPage(1), [range, type, query]);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const avg = rows.length ? Math.round(rows.reduce((s, t) => s + minutes(t.duration), 0) / rows.length) : 0;
  const photos = rows.reduce((s, t) => s + t.photos, 0);

  const exportCsv = () => {
    const head = ['Work order', 'Hazard', 'Type', 'Severity', 'Location', 'Completed', 'Time on site', 'Photos'];
    const lines = rows.map((t) => [t.id, t.hazardId, t.type, t.severity, t.location, t.completedAt, t.duration, t.photos].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
    const blob = new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spot-completed-tasks.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="History"
        title="Completed Tasks"
        subtitle="Every work order your crew has closed with photo proof. The hazard of each task is marked Resolved."
        actions={
          <button
            type="button"
            onClick={exportCsv}
            disabled={rows.length === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60 disabled:opacity-40"
          >
            <IconDownload className="h-3.5 w-3.5" /> Export CSV
          </button>
        }
      />

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3" aria-label="Summary">
        <StatTile label="Completed tasks" value={rows.length} note={`in the selected period`} icon={<IconClipboardCheck className="h-4 w-4" />} tone="green" />
        <StatTile label="Avg time on site" value={rows.length ? `${avg} min` : '-'} note="per task" icon={<IconClock className="h-4 w-4" />} tone="cyan" />
        <StatTile label="Proof photos" value={photos} note="uploaded as evidence" icon={<IconClipboardCheck className="h-4 w-4" />} tone="violet" />
      </section>

      <section className="dash-glass-card flex flex-col gap-4 rounded-2xl p-4 xl:flex-row xl:items-center xl:justify-between" aria-label="Filters">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((f) => (
            <button key={f.key} type="button" onClick={() => setType(f.key)} aria-pressed={type === f.key} className={chip(type === f.key)}>
              {f.label}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px self-center bg-white/10 sm:block" />
          {RANGES.map((r) => (
            <button key={r.key} type="button" onClick={() => setRange(r.key)} aria-pressed={range === r.key} className={chip(range === r.key)}>
              {r.label}
            </button>
          ))}
        </div>
        <label className="relative block w-full xl:w-72">
          <span className="sr-only">Search completed tasks</span>
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search work order, hazard or place"
            className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-2.5 pl-10 pr-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
          />
        </label>
      </section>

      <section className="space-y-3" aria-label="Completed task list">
        {visible.length === 0 && (
          <div className="dash-glass-card rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-white">No completed tasks found</p>
            <p className="mt-1 text-sm text-[#a9a4b8]">Try a longer period or clear the search.</p>
          </div>
        )}
        {visible.map((t) => (
          <article key={t.id} className="dash-glass-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5">
            <HazardThumb type={t.type} badge="DONE" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-brand-cyan">{t.id}</span>
                <span className="font-mono text-[11px] text-[#8f8a9f]">Hazard {t.hazardId}</span>
                <StatusPill status="Resolved" />
                <SeverityPill level={t.severity} />
              </div>
              <h2 className="mt-1.5 text-base font-bold text-white">{t.title}</h2>
              <p className="text-sm text-[#a9a4b8]">{t.location}</p>
              <p className="mt-1 text-xs text-[#8f8a9f]">{t.note}</p>
            </div>
            <dl className="grid shrink-0 grid-cols-3 gap-4 text-right sm:w-72">
              {[
                ['Completed', t.completedAt],
                ['On site', t.duration],
                ['Photos', t.photos],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                  <dd className="mt-0.5 text-xs font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      {rows.length > PAGE_SIZE && (
        <nav className="flex items-center justify-between" aria-label="Pagination">
          <p className="font-mono text-[11px] text-[#8f8a9f]">
            Showing {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, rows.length)} of {rows.length}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-white">
              {page} / {pages}
            </span>
            <button type="button" onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} aria-label="Next page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}