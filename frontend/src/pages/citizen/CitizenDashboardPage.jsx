import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { CITIZEN_PROFILE, RECENT_REPORTS } from '@/data/citizenMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import {
  IconArrowForward,
  IconCheckCircle,
  IconMapPin,
  IconRadar,
  IconUser,
} from '@/components/auth/AuthIcons';
import {
  IconAward,
  IconCameraPlus,
  IconChevronRight,
  IconClipboardCheck,
  IconClock,
  IconMegaphone,
  IconPlus,
  IconWrench,
} from '@/components/citizen/CitizenIcons';

const KPI_CARDS = [
  {
    title: 'Reports Submitted',
    value: '14',
    badge: '+3 this mo',
    note: 'Historical citizen uploads via YOLOv8 engine',
    accentLine: 'via-violet-400/70',
    iconBg: 'bg-violet-500/15 text-violet-300 border-violet-400/20',
    badgeClass: 'bg-violet-500/15 text-violet-200 border-violet-400/25',
    valueClass: 'text-white',
    icon: IconCameraPlus,
  },
  {
    title: 'Municipal Review',
    value: '03',
    badge: 'In Triage',
    note: 'Average CDA response window: 2.4 hrs',
    accentLine: 'via-amber-400/80',
    iconBg: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    badgeClass: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
    valueClass: 'text-amber-300',
    icon: IconClipboardCheck,
  },
  {
    title: 'Scheduled Repairs',
    value: '02',
    badge: 'Dispatched',
    note: 'Assigned to CDA Field Crew #04',
    accentLine: 'via-brand-cyan/80',
    iconBg: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/25',
    badgeClass: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/25',
    valueClass: 'text-brand-cyan',
    icon: IconWrench,
  },
  {
    title: 'Resolved & Repaired',
    value: '09',
    badge: '100% Rate',
    note: 'Citizen verified audit & geostamp seal',
    accentLine: 'via-emerald-400/80',
    iconBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    badgeClass: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/25',
    valueClass: 'text-emerald-300',
    icon: IconCheckCircle,
  },
];

const SEVERITY_BADGE = {
  High: 'border-red-500/35 bg-red-500/15 text-red-300',
  Medium: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
  Low: 'border-brand-cyan/35 bg-brand-cyan/15 text-brand-cyan',
};

const STATUS_BADGE = {
  Scheduled: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
  Verified: 'border-violet-400/30 bg-violet-500/15 text-violet-200',
  Resolved: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
};

const RAIL_COLOR = {
  High: 'bg-red-500',
  Medium: 'bg-amber-400',
  Low: 'bg-brand-cyan',
};

export default function CitizenDashboardPage() {
  const xpPercent = Math.round((CITIZEN_PROFILE.xp / CITIZEN_PROFILE.nextXp) * 100);

  return (
    <div className="dash-stagger flex flex-col gap-6">
      {/* Hero welcome header */}
      <section className="dash-glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-magenta/15 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-72 rounded-full bg-brand-cyan/10 blur-[110px]"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
              <span className="flex items-center gap-1.5 text-brand-cyan">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan motion-reduce:animate-none" />
                Node Verified: {CITIZEN_PROFILE.nodeId}
              </span>
              <span className="text-[#6f6b7d]">&bull;</span>
              <span className="text-[#b7b2c6]">{CITIZEN_PROFILE.coords}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Welcome back, {CITIZEN_PROFILE.shortName}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#a9a4b8]">
              Your localized telemetry node is active in{' '}
              <span className="font-semibold text-brand-cyan">{CITIZEN_PROFILE.sector}</span>. 4 reported incidents in your immediate radius awaiting civic sync.
            </p>
          </div>

          <Link
            to={ROUTES.REPORT_HAZARD}
            className="btn-cyber-shimmer inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d444f7] via-[#8b73ff] to-[#18c8ff] px-6 py-3.5 font-mono text-xs font-bold tracking-wide text-white shadow-[0_0_28px_rgba(139,115,255,0.45)] transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
          >
            <IconCameraPlus className="h-4 w-4" />
            <span>Report New Hazard</span>
            <IconPlus className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 4 KPI cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Report statistics">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="dash-glass-card group relative overflow-hidden rounded-2xl p-5 hover:-translate-y-0.5"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${card.accentLine} to-transparent`}
              />
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9e99ae]">
                  {card.title}
                </span>
                <span className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border ${card.iconBg}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className={`font-mono text-4xl font-extrabold tracking-tight ${card.valueClass}`}>
                  {card.value}
                </span>
                <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${card.badgeClass}`}>
                  {card.badge}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[#9590a6]">{card.note}</p>
            </article>
          );
        })}
      </section>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Recent Reports feed */}
        <section className="flex flex-col gap-4 xl:col-span-8" aria-labelledby="recent-reports-heading">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 id="recent-reports-heading" className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-brand-magenta shadow-[0_0_8px_#E81CFF]" />
              Recent Reports &amp; Live Status
            </h2>
            <Link
              to={ROUTES.MY_REPORTS}
              className="group inline-flex items-center gap-1 font-mono text-xs font-semibold text-brand-cyan transition-colors hover:text-white"
            >
              <span>View Archive</span>
              <IconChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {RECENT_REPORTS.map((report) => {
              const railColor =
                report.status === 'Resolved' ? 'bg-emerald-400' : RAIL_COLOR[report.severity] ?? 'bg-brand-cyan';
              const statusTone = STATUS_BADGE[report.status] ?? STATUS_BADGE.Verified;

              return (
                <article
                  key={report.id}
                  className="dash-glass-card group relative overflow-hidden rounded-2xl p-4 hover:-translate-y-0.5 sm:p-5"
                >
                  {/* Colored left rail */}
                  <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${railColor}`} />

                  <div className="flex flex-wrap items-center justify-between gap-2 pl-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${SEVERITY_BADGE[report.severity]}`}
                      >
                        {report.severity} Severity
                      </span>
                      <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusTone}`}>
                        {report.status}
                      </span>
                      <span className="font-mono text-[10px] text-[#8f8a9f]">ID #{report.id}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#9e99ae]">
                      <IconClock className="h-3 w-3" />
                      {report.time}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 pl-2 sm:flex-row sm:items-center">
                    <HazardThumb type={report.type} badge="YOLO" />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-violet-200">
                        {report.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#a9a4b8]">
                        <IconMapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span className="truncate">{report.location}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-5 sm:text-right">
                      <div>
                        <div className="font-mono text-[10px] text-[#8f8a9f]">AI Confidence</div>
                        <div className="mt-0.5 font-mono text-xs font-bold text-brand-cyan">
                          {report.confidence}% YOLOv8
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-[#8f8a9f]">{report.dispatchLabel}</div>
                        <div
                          className={`mt-0.5 font-mono text-xs font-semibold ${
                            report.status === 'Resolved' ? 'text-emerald-300' : 'text-white'
                          }`}
                        >
                          {report.dispatchValue}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pl-2 pt-3">
                    <span className="flex items-center gap-2 font-mono text-[11px] text-[#9e99ae]">
                      <span className={`h-1.5 w-1.5 rounded-full ${railColor}`} />
                      {report.footerNote}
                    </span>
                    <Link
                      to={`/citizen/reports/${report.id}`}
                      className="group/link inline-flex items-center gap-1 font-mono text-xs font-semibold text-violet-300 transition-colors hover:text-brand-cyan"
                    >
                      <span>{report.cta}</span>
                      <IconArrowForward className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Right telemetry sidebar column */}
        <aside className="flex flex-col gap-5 xl:col-span-4">
          {/* Zone Telemetry Radar */}
          <div className="dash-glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <IconRadar className="h-4 w-4 text-brand-cyan" />
                Zone Telemetry
              </h3>
              <span className="rounded border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#b7b2c6]">
                Sector H-12
              </span>
            </div>

            {/* Animated cyber radar viewport */}
            <div className="relative mt-4 h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0b11]">
              <svg viewBox="0 0 280 176" className="h-full w-full" aria-hidden="true">
                {/* Grid */}
                <defs>
                  <pattern id="radarGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="280" height="176" fill="url(#radarGrid)" />
                {/* Geofence dashed polygon */}
                <polygon
                  points="32,28 242,18 256,144 46,158"
                  fill="rgba(24,200,255,0.04)"
                  stroke="rgba(24,200,255,0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                />
                {/* Concentric rings */}
                <circle cx="140" cy="88" r="26" fill="none" stroke="rgba(255,255,255,0.09)" />
                <circle cx="140" cy="88" r="52" fill="none" stroke="rgba(255,255,255,0.07)" />
                <circle cx="140" cy="88" r="76" fill="none" stroke="rgba(255,255,255,0.05)" />
                {/* Hazard pins */}
                <circle cx="118" cy="70" r="4" fill="#f87171" />
                <circle cx="182" cy="108" r="4" fill="#f87171" />
                <circle cx="146" cy="54" r="3.5" fill="#fbbf24" />
                <circle cx="102" cy="126" r="3.5" fill="#34d399" />
                <circle cx="204" cy="64" r="3.5" fill="#34d399" />
                <circle cx="158" cy="132" r="3.5" fill="#34d399" />
              </svg>

              {/* Rotating radar sweep overlay */}
              <div
                aria-hidden="true"
                className="dash-radar-sweep pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75"
              />

              {/* Legend pills */}
              <div className="absolute inset-x-2 bottom-2 flex items-center justify-center gap-3 rounded-lg border border-white/10 bg-black/75 px-2.5 py-1 font-mono text-[9px] text-[#d6d2e2] backdrop-blur">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />2 High
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />1 Review
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />3 Cleared
                </span>
              </div>
            </div>

            <Link
              to={ROUTES.SERVICE_AREA_MAP}
              className="group mt-3.5 flex items-center justify-center gap-1 font-mono text-xs font-semibold text-brand-cyan transition-colors hover:text-white"
            >
              <span>Open Full Spatial Radar</span>
              <IconArrowForward className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Municipal Advisory */}
          <div className="dash-glass-card relative overflow-hidden rounded-2xl border-brand-magenta/20 p-5">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-magenta" />
            <div className="pl-2">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3a8ff]">
                <IconMegaphone className="h-4 w-4" />
                Municipal Advisory
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#d6d2e2]">
                CDA Road Maintenance Crew deployed on Main Boulevard H-12 from 09:00 - 15:00 today. Expect minor diversions.
              </p>
              <p className="mt-3 font-mono text-[10px] text-[#8f8a9f]">
                CDA Central Ops &bull; Valid until 15:00 PKT
              </p>
            </div>
          </div>

          {/* Citizen Impact Card */}
          <div className="dash-glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                  <IconAward className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Citizen Impact</h3>
                  <p className="font-mono text-[10px] text-brand-cyan">{CITIZEN_PROFILE.level}</p>
                </div>
              </div>
              <span className="font-mono text-lg font-extrabold text-[#f3a8ff]">
                {CITIZEN_PROFILE.xp} XP
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#a9a4b8]">
                <span>Next Rank: {CITIZEN_PROFILE.nextRank}</span>
                <span className="text-white">
                  {CITIZEN_PROFILE.xp} / {CITIZEN_PROFILE.nextXp.toLocaleString()} XP
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="dash-bar-grow h-full rounded-full bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan shadow-[0_0_12px_rgba(24,200,255,0.45)]"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center">
                <div className="font-mono text-base font-extrabold text-white">
                  {CITIZEN_PROFILE.accuracy}
                </div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                  Accuracy Ratio
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center">
                <div className="font-mono text-base font-extrabold text-emerald-300">
                  {CITIZEN_PROFILE.rank}
                </div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                  Sector H-12 Rank
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] text-[#8f8a9f]">
              <IconUser className="h-3.5 w-3.5" />
              <span>Verified Reporter • {CITIZEN_PROFILE.id}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
