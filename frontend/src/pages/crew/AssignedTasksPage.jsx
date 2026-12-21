import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { COMPLETED_TASKS, CREW_PROFILE, CREW_TASKS } from '@/data/crewMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import { IconAlertTriangle, IconChevronRight, IconClipboardCheck, IconClock, IconCompass, IconSearch, IconWrench } from '@/components/citizen/CitizenIcons';
import { PageHeader, SeverityPill, StatTile, StatusPill } from '@/components/shared/SharedUi';

const STATUS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'InProgress', label: 'In Progress' },
  { key: 'Assigned', label: 'Assigned' },
];
const TYPE_FILTERS = [
  { key: 'all', label: 'All types' },
  { key: 'pothole', label: 'Pothole' },
  { key: 'crack', label: 'Crack' },
];

const mapsUrl = (c) => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`;
const chip = (active) =>
  `rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
    active ? 'border-brand-violet/50 bg-brand-violet/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white'
  }`;

export default function AssignedTasksPage() {
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');

  const tasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREW_TASKS.filter(
      (t) =>
        (status === 'all' || t.status === status) &&
        (type === 'all' || t.type === type) &&
        (!q || [t.id, t.hazardId, t.title, t.location].some((v) => v.toLowerCase().includes(q)))
    );
  }, [status, type, query]);

  const doneToday = COMPLETED_TASKS.filter((t) => t.daysAgo === 0).length;

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow={`${CREW_PROFILE.crewName} \u2022 ${CREW_PROFILE.crewType} crew`}
        title="Assigned Tasks"
        subtitle="Work orders assigned to your crew by the Admin. Open a task to see the location, photo and notes, then upload completion proof to close it."
      />

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Task summary">
        <StatTile label="Active tasks" value={CREW_TASKS.length} note="assigned to your crew" icon={<IconWrench className="h-4 w-4" />} tone="violet" />
        <StatTile label="High priority" value={CREW_TASKS.filter((t) => t.priority === 'High').length} note="do these first" icon={<IconAlertTriangle className="h-4 w-4" />} tone="magenta" />
        <StatTile label="Due today" value={CREW_TASKS.filter((t) => t.dueToday).length} note="before end of shift" icon={<IconClock className="h-4 w-4" />} tone="cyan" />
        <StatTile label="Completed today" value={doneToday} note="with proof uploaded" icon={<IconClipboardCheck className="h-4 w-4" />} tone="green" />
      </section>

      {/* Filters */}
      <section className="dash-glass-card flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between" aria-label="Filters">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setStatus(f.key)} aria-pressed={status === f.key} className={chip(status === f.key)}>
              {f.label}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px self-center bg-white/10 sm:block" />
          {TYPE_FILTERS.map((f) => (
            <button key={f.key} type="button" onClick={() => setType(f.key)} aria-pressed={type === f.key} className={chip(type === f.key)}>
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search tasks</span>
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

      {/* Task cards */}
      <section className="space-y-4" aria-label="Task list">
        {tasks.length === 0 && (
          <div className="dash-glass-card rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-white">No tasks match your filters</p>
            <p className="mt-1 text-sm text-[#a9a4b8]">Clear the search or choose a different filter.</p>
          </div>
        )}

        {tasks.map((t) => (
          <article key={t.id} className="dash-glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-start">
              <HazardThumb type={t.type} badge="AI" />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-brand-cyan">{t.id}</span>
                  <span className="font-mono text-[11px] text-[#8f8a9f]">Hazard {t.hazardId}</span>
                  <StatusPill status={t.status} />
                  <SeverityPill level={t.severity} />
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-white">{t.title}</h2>
                <p className="mt-1 text-sm text-[#a9a4b8]">
                  {t.location} <span className="text-[#6f6b7d]">&bull;</span> {t.sector}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ['Due', t.due],
                    ['Size', t.dimensions],
                    ['AI confidence', `${t.confidence}%`],
                    ['Merged reports', t.reportCount],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-3 text-xs text-[#8f8a9f]">
                  Assigned by {t.assignedBy} &bull; {t.assignedAt}
                </p>
              </div>

              <div className="flex shrink-0 flex-row gap-3 md:w-44 md:flex-col">
                <Link
                  to={ROUTES.CREW_TASK_DETAIL.replace(':id', t.id)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-hero-cta px-4 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
                >
                  Open task <IconChevronRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={mapsUrl(t.coords)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-[#e7e4ef] transition-colors hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
                >
                  <IconCompass className="h-3.5 w-3.5" /> Navigate
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}