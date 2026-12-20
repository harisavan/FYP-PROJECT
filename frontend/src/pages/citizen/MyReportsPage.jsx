import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { MY_REPORTS_DATA } from '@/data/citizenMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import {
  IconCheckCircle,
  IconMapPin,
  IconRadar,
  IconShieldCheck,
  IconTarget,
} from '@/components/auth/AuthIcons';
import {
  IconAlertTriangle,
  IconCalendar,
  IconCameraPlus,
  IconChevronLeft,
  IconChevronRight,
  IconCrack,
  IconDownload,
  IconEdgeBreak,
  IconPlus,
  IconRouter,
  IconSearch,
  IconTrash,
  IconWrench,
} from '@/components/citizen/CitizenIcons';

const TYPE_FILTERS = [
  { id: 'All', label: 'All', icon: null },
  { id: 'Pothole', label: 'Pothole', icon: IconTarget },
  { id: 'Crack', label: 'Crack', icon: IconCrack },
  { id: 'Edge Break', label: 'Edge Break', icon: IconEdgeBreak },
  { id: 'Garbage', label: 'Garbage', icon: IconTrash },
];

const SEVERITY_STYLE = {
  High: { badge: 'bg-red-500/20 text-red-200 border-red-400/35', label: 'HIGH (CRIT)' },
  Medium: { badge: 'bg-white/10 text-[#e7e4ef] border-white/15', label: 'MEDIUM' },
  Low: { badge: 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30', label: 'LOW (MINOR)' },
};

const STATUS_STYLE = {
  Scheduled: 'border-brand-cyan/35 bg-brand-cyan/15 text-brand-cyan',
  Resolved: 'border-violet-300/30 bg-violet-500/15 text-violet-200',
  Verified: 'border-white/15 bg-white/[0.08] text-[#e7e4ef]',
  Reported: 'border-white/10 bg-white/[0.04] text-[#b7b2c6]',
};

const PAGE_SIZE = 5;

export default function MyReportsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [dateRange, setDateRange] = useState('all');
  const [page, setPage] = useState(1);

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MY_REPORTS_DATA.filter((item) => {
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (severityFilter !== 'All' && item.severity !== severityFilter) return false;
      if (dateRange === '30d' && item.range !== '30d') return false;
      if (
        q &&
        !item.id.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q) &&
        !item.sector.toLowerCase().includes(q) &&
        !item.type.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, typeFilter, statusFilter, severityFilter, dateRange]);

  const totalPages = Math.max(1, Math.ceil(filteredReports.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredReports.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const countByType = (id) =>
    id === 'All'
      ? MY_REPORTS_DATA.length
      : MY_REPORTS_DATA.filter((r) => r.type === id).length;

  const handleExportCsv = () => {
    const headers = ['ID', 'Type', 'Location', 'Sector', 'Severity', 'Confidence', 'Status', 'Date'];
    const rows = filteredReports.map((r) => [
      r.id,
      r.type,
      `"${r.location}"`,
      `"${r.sector}"`,
      r.severity,
      `${r.confidence}%`,
      r.status,
      `"${r.date}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spot-my-reports.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resolvedPct = Math.round(
    (MY_REPORTS_DATA.filter((r) => r.status === 'Resolved').length / MY_REPORTS_DATA.length) * 100
  );

  return (
    <div className="dash-stagger flex flex-col gap-6">
      {/* Header + cleanly fitted 3 KPI chips (no clipping!) */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <div className="inline-flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-2.5 py-0.5 text-brand-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              Citizen Telemetry Ledger
            </span>
            <span className="text-[#8f8a9f]">Geofence: ISB Sector H-12</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            My Submitted Reports
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[#a9a4b8]">
            Track real-time municipal response, AI verification confidence, and scheduled repair crews for your reports.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap xl:flex-nowrap">
          <div className="dash-glass-card flex items-center gap-2.5 rounded-2xl px-4 py-3">
            <span className="hidden h-8 w-8 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 sm:inline-flex">
              <IconRadar className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#9e99ae]">AI Accuracy</div>
              <div className="font-mono text-lg font-extrabold text-white">92.4%</div>
            </div>
          </div>

          <div className="dash-glass-card flex items-center gap-2.5 rounded-2xl px-4 py-3">
            <span className="hidden h-8 w-8 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan sm:inline-flex">
              <IconWrench className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#9e99ae]">Active Crews</div>
              <div className="font-mono text-lg font-extrabold text-white">3 Units</div>
            </div>
          </div>

          <div className="dash-glass-card flex items-center gap-2.5 rounded-2xl px-4 py-3">
            <span className="hidden h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 sm:inline-flex">
              <IconCheckCircle className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#9e99ae]">Resolved</div>
              <div className="font-mono text-lg font-extrabold text-emerald-300">{resolvedPct}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters toolbar */}
      <section className="dash-glass-card flex flex-col gap-4 rounded-2xl p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by report ID, street name, or landmark..."
              className="w-full rounded-xl border border-white/[0.08] bg-[#121118] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#726d82] transition-all focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-white/[0.08] bg-[#121118] px-3.5 py-2.5 font-mono text-xs text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20 lg:col-span-2"
          >
            <option value="All">All Statuses</option>
            <option value="Reported">Reported</option>
            <option value="Verified">Verified</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            aria-label="Filter by severity"
            value={severityFilter}
            onChange={(e) => {
              setSeverityFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-white/[0.08] bg-[#121118] px-3.5 py-2.5 font-mono text-xs text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20 lg:col-span-2"
          >
            <option value="All">All Severities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <div className="relative lg:col-span-2">
            <IconCalendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8f8a9f]" />
            <select
              aria-label="Filter by date range"
              value={dateRange}
              onChange={(e) => {
                setDateRange(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-white/[0.08] bg-[#121118] py-2.5 pl-9 pr-3 font-mono text-xs text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
            >
              <option value="all">All Time</option>
              <option value="30d">Past 30 Days</option>
            </select>
          </div>
        </div>

        {/* Hazard type pills */}
        <div className="flex flex-wrap items-center gap-2">
          {TYPE_FILTERS.map((f) => {
            const Icon = f.icon;
            const active = typeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setTypeFilter(f.id);
                  setPage(1);
                }}
                className={[
                  'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all duration-200',
                  active
                    ? 'border-violet-300 bg-[#d4caff] text-[#1a0a52] shadow-[0_0_16px_rgba(202,190,255,0.35)]'
                    : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:border-white/20 hover:bg-white/[0.07] hover:text-white',
                ].join(' ')}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>
                  {f.label} ({countByType(f.id)})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reports Data Table */}
      <section className="dash-glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9e99ae]">
                <th className="px-4 py-3.5">Report ID &amp; Hazard</th>
                <th className="px-3 py-3.5">Visual Telemetry</th>
                <th className="px-3 py-3.5">Location &amp; Sector</th>
                <th className="px-3 py-3.5">AI Severity &amp; Confidence</th>
                <th className="px-3 py-3.5">Municipal Status</th>
                <th className="px-3 py-3.5">Timestamp</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-[#9e99ae]">
                      <IconAlertTriangle className="h-6 w-6 text-amber-300" />
                      <p className="text-sm font-medium text-white">No reports match your filters</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearch('');
                          setTypeFilter('All');
                          setStatusFilter('All');
                          setSeverityFilter('All');
                          setDateRange('all');
                        }}
                        className="mt-1 font-mono text-xs text-brand-cyan hover:underline"
                      >
                        Reset all filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => {
                  const sev = SEVERITY_STYLE[row.severity] ?? SEVERITY_STYLE.Medium;
                  const statusTone = STATUS_STYLE[row.status] ?? STATUS_STYLE.Reported;

                  return (
                    <tr
                      key={row.id}
                      className="group transition-colors duration-150 hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-4 align-middle">
                        <div className="font-mono text-xs font-bold text-white">#{row.id}</div>
                        <span className="mt-1 inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-medium text-brand-cyan">
                          {row.type}
                        </span>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <HazardThumb type={row.type} badge="YOLO-8" size="sm" />
                      </td>

                      <td className="max-w-[240px] px-3 py-4 align-middle">
                        <div className="truncate text-sm font-medium text-white">{row.location}</div>
                        <div className="mt-1 flex items-center gap-1 font-mono text-[10px] text-[#9e99ae]">
                          <IconMapPin className="h-3 w-3 shrink-0 text-brand-cyan" />
                          <span>{row.sector}</span>
                        </div>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${sev.badge}`}>
                          {sev.label}
                        </span>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/[0.08]">
                            <div
                              className="h-full rounded-full bg-brand-cyan"
                              style={{ width: `${row.confidence}%` }}
                            />
                          </div>
                          <span className="font-mono text-[10px] font-semibold text-brand-cyan">
                            {row.confidence}%
                          </span>
                        </div>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusTone}`}>
                          {row.status === 'Resolved' && <IconCheckCircle className="h-3 w-3" />}
                          {row.status === 'Scheduled' && <IconWrench className="h-3 w-3" />}
                          {row.status === 'Verified' && <IconShieldCheck className="h-3 w-3" />}
                          <span>{row.status}</span>
                        </span>
                        <div className="mt-1.5 text-[11px] text-[#9e99ae]">{row.statusNote}</div>
                      </td>

                      <td className="px-3 py-4 align-middle">
                        <div className="font-mono text-xs font-medium text-white">{row.date}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#8f8a9f]">{row.time}</div>
                      </td>

                      <td className="px-4 py-4 text-right align-middle">
                        <Link
                          to={`/citizen/reports/${row.id}`}
                          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#d8d4e5] transition-all hover:border-brand-cyan/45 hover:bg-brand-cyan/15 hover:text-white"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer: count + export + pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] bg-white/[0.015] px-4 py-3.5 sm:flex-row sm:px-5">
          <p className="font-mono text-xs text-[#9e99ae]">
            Showing{' '}
            <span className="font-bold text-white">
              {filteredReports.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredReports.length)}
            </span>{' '}
            of <span className="font-bold text-white">{filteredReports.length}</span> submitted reports
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#d8d4e5] transition-colors hover:border-brand-cyan/40 hover:text-white"
              >
                <IconDownload className="h-3 w-3" />
                CSV
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#d8d4e5] transition-colors hover:border-violet-400/40 hover:text-white"
              >
                <IconDownload className="h-3 w-3" />
                PDF
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9c4d8] transition hover:bg-white/10 hover:text-white disabled:opacity-40"
              >
                <IconChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={[
                    'inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold transition-all',
                    num === safePage
                      ? 'bg-[#d4caff] text-[#1a0a52] shadow-[0_0_14px_rgba(202,190,255,0.45)]'
                      : 'border border-white/10 bg-white/[0.04] text-[#b7b2c6] hover:text-white',
                  ].join(' ')}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9c4d8] transition hover:bg-white/10 hover:text-white disabled:opacity-40"
              >
                <IconChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom relay node & new report CTA bar */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="dash-glass-card flex items-center gap-3.5 rounded-2xl p-4 lg:col-span-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/15 text-brand-cyan">
            <IconRouter className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#8f8a9f]">
              Sync Relay Node
            </div>
            <div className="truncate font-mono text-xs font-bold text-white">
              ISB-S8-RELAY-04 (Active)
            </div>
            <div className="font-mono text-[10px] text-brand-cyan">
              Latency 14ms &bull; Proof-of-Hazard Stamped
            </div>
          </div>
        </div>

        <div className="dash-glass-card flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6 lg:col-span-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <IconCameraPlus className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Encountered a new road anomaly in Sector H-12?
              </p>
              <p className="text-xs text-[#9e99ae]">
                Instant automated detection model classifies severity within 1.2s.
              </p>
            </div>
          </div>

          <Link
            to={ROUTES.REPORT_HAZARD}
            className="btn-cyber-shimmer inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#b89eff] px-5 py-2.5 font-mono text-xs font-bold text-[#1a0a52] shadow-[0_0_20px_rgba(184,158,255,0.4)] transition-all hover:scale-[1.02] hover:bg-[#cbb8ff]"
          >
            <IconPlus className="h-4 w-4" />
            <span>New Report</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
