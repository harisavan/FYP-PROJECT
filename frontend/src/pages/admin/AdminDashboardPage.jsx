import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { HAZARDS, TYPE_LABEL, TYPE_LIST, SEVERITY_LIST, STATUS_LIST, summarize } from '@/data/adminMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import { IconAlertTriangle, IconChevronRight, IconClipboardCheck, IconDocument, IconWrench } from '@/components/citizen/CitizenIcons';
import { PageHeader, SeverityPill, StatTile } from '@/components/shared/SharedUi';
import { AiStatusPill, SEVERITY_COLOR, STATUS_COLOR, TYPE_COLOR, TypePill } from '@/components/admin/AdminUi';
import { BarRows, DonutChart, StackedBars } from '@/components/admin/Charts';

const card = 'dash-glass-card rounded-2xl p-5 sm:p-6';
const h2 = 'mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]';

export default function AdminDashboardPage() {
  const s = useMemo(() => summarize(), []);

  // Reports waiting for a decision: AI problems first, then the most severe
  const queue = useMemo(() => {
    const rank = { High: 0, Medium: 1, Low: 2 };
    return HAZARDS.filter((h) => h.status === 'Reported')
      .sort((a, b) => (a.aiStatus === 'Completed') - (b.aiStatus === 'Completed') || rank[a.severity] - rank[b.severity])
      .slice(0, 5);
  }, []);

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Admin console"
        title="Admin Dashboard"
        subtitle="A live summary of hazards, review work and crews. Every number here is calculated from the hazard registry."
        actions={
          <>
            <Link to={`${ROUTES.ADMIN_HAZARDS}?status=Reported`} className="inline-flex items-center gap-2 rounded-xl bg-hero-cta px-4 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
              Open review queue <IconChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={ROUTES.ADMIN_HAZARDS} className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
              All hazards
            </Link>
          </>
        }
      />

      {/* KPI tiles (FR-ADM-01) */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Key numbers">
        <StatTile label="Active hazards" value={s.active} note={`${s.total} reports in total`} icon={<IconDocument className="h-4 w-4" />} tone="violet" />
        <StatTile label="Awaiting review" value={s.awaitingReview} note={`${s.needsAttention} need manual attention`} icon={<IconAlertTriangle className="h-4 w-4" />} tone="magenta" />
        <StatTile label="Scheduled" value={s.scheduled} note="work orders in progress" icon={<IconWrench className="h-4 w-4" />} tone="cyan" />
        <StatTile label="Resolved this week" value={s.resolvedWeek} note="closed with crew proof" icon={<IconClipboardCheck className="h-4 w-4" />} tone="green" />
      </section>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className={`${card} lg:col-span-2`} aria-labelledby="trend-title">
          <h2 id="trend-title" className={h2}>
            Reports in the last 7 days
          </h2>
          <StackedBars days={s.perDay} colors={SEVERITY_COLOR} />
        </section>

        <section className={card} aria-labelledby="type-title">
          <h2 id="type-title" className={h2}>
            Active hazards by type
          </h2>
          <DonutChart centerLabel="Active" ariaLabel="Active hazards by type" data={TYPE_LIST.map((t) => ({ label: TYPE_LABEL[t], value: s.byType[t], color: TYPE_COLOR[t] }))} />
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Review queue */}
        <section className={`${card} lg:col-span-2`} aria-labelledby="queue-title">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="queue-title" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Needs your attention
            </h2>
            <span className="rounded-full border border-brand-magenta/30 bg-brand-magenta/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-fuchsia-300">{s.awaitingReview} awaiting</span>
          </div>

          {queue.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#a9a4b8]">No reports are waiting for review.</p>
          ) : (
            <ul className="space-y-3">
              {queue.map((h) => (
                <li key={h.id} className="flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:flex-row sm:items-center">
                  <HazardThumb type={h.type} badge="AI" size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-brand-cyan">#{h.id}</span>
                      <TypePill type={h.type} />
                      <SeverityPill level={h.severity} />
                      <AiStatusPill aiStatus={h.aiStatus} />
                    </div>
                    <p className="mt-1 truncate text-sm font-semibold text-white">
                      {h.location}, {h.sector}
                    </p>
                    <p className="font-mono text-[11px] text-[#8f8a9f]">
                      {h.reporter} &bull; {h.when}
                      {h.reports > 1 ? ` \u2022 ${h.reports} merged reports` : ''}
                    </p>
                  </div>
                  <Link
                    to={ROUTES.ADMIN_HAZARD_DETAIL.replace(':id', h.id)}
                    className="inline-flex shrink-0 items-center justify-center rounded-lg bg-hero-cta px-4 py-2 font-mono text-[11px] font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
                  >
                    Review
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Status + severity */}
        <div className="space-y-6">
          <section className={card} aria-labelledby="status-title">
            <h2 id="status-title" className={h2}>
              Hazards by status
            </h2>
            <BarRows rows={STATUS_LIST.map((st) => ({ label: st, value: s.byStatus[st], color: STATUS_COLOR[st] }))} />
          </section>

          <section className={card} aria-labelledby="sev-title">
            <h2 id="sev-title" className={h2}>
              Active by severity
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {SEVERITY_LIST.map((sev) => (
                <div key={sev} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
                  <p className="text-2xl font-extrabold text-white">{s.bySeverity[sev]}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider" style={{ color: SEVERITY_COLOR[sev] }}>
                    {sev}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Crew workload */}
      <section aria-labelledby="crew-title">
        <h2 id="crew-title" className={h2}>
          Crew workload
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {s.crews.map((c) => (
            <article key={c.name} className="dash-glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-base font-bold text-white">{c.name}</p>
                  <p className="font-mono text-[11px] text-[#8f8a9f]">Lead: {c.lead}</p>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a9a4b8]">{c.type}</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">Active tasks</dt>
                  <dd className="mt-0.5 text-xl font-extrabold text-white">{c.active}</dd>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">Resolved (7 days)</dt>
                  <dd className="mt-0.5 text-xl font-extrabold text-emerald-300">{c.resolvedWeek}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}