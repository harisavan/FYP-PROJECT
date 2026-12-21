import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HAZARDS, STATUS_LIST } from '@/data/adminMockData';
import HazardFilters, { DEFAULT_FILTERS } from '@/components/admin/HazardFilters';
import HazardTable from '@/components/admin/HazardTable';
import { IconChevronLeft, IconChevronRight, IconDownload } from '@/components/citizen/CitizenIcons';
import { PageHeader } from '@/components/shared/SharedUi';

const PAGE_SIZE = 8;

export default function HazardsListPage() {
  // /admin/hazards?status=Reported opens the list already filtered (used by the dashboard)
  const [params] = useSearchParams();
  const initialStatus = STATUS_LIST.includes(params.get('status')) ? params.get('status') : 'all';

  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, status: initialStatus });
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return HAZARDS.filter(
      (h) =>
        (filters.severity === 'all' || h.severity === filters.severity) &&
        (filters.status === 'all' || h.status === filters.status) &&
        (filters.type === 'all' || h.type === filters.type) &&
        (filters.range === 'all' || h.daysAgo <= Number(filters.range)) &&
        (!q || [h.id, h.location, h.sector, h.reporter].some((v) => v.toLowerCase().includes(q)))
    ).sort((a, b) => a.daysAgo - b.daysAgo);
  }, [filters]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  useEffect(() => setPage(1), [filters]);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const exportCsv = () => {
    const head = ['ID', 'Type', 'Severity', 'Status', 'AI status', 'Confidence', 'Location', 'Sector', 'Reporter', 'Merged reports', 'Reported'];
    const lines = rows.map((h) => [h.id, h.type, h.severity, h.status, h.aiStatus, h.confidence ?? '', h.location, h.sector, h.reporter, h.reports, h.when].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
    const blob = new Blob([[head.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spot-hazards.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Hazard registry"
        title="Hazards List"
        subtitle="Every reported Pothole, Crack and Garbage hazard. Filter by severity, status, type or date, then open a hazard to verify or reject it."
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

      <HazardFilters filters={filters} onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))} onReset={() => setFilters(DEFAULT_FILTERS)} resultCount={rows.length} total={HAZARDS.length} />

      <HazardTable rows={visible} />

      {rows.length > PAGE_SIZE && (
        <nav className="flex items-center justify-between" aria-label="Pagination">
          <p className="font-mono text-[11px] text-[#8f8a9f]">
            Page {page} of {pages}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === page ? 'page' : undefined}
                className={`inline-flex h-9 min-w-[36px] items-center justify-center rounded-lg border px-2 font-mono text-xs ${
                  n === page ? 'border-brand-violet/50 bg-brand-violet/25 text-white' : 'border-white/10 text-[#b7b2c6] hover:bg-white/[0.07]'
                }`}
              >
                {n}
              </button>
            ))}
            <button type="button" onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} aria-label="Next page" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#d6d2e2] hover:bg-white/[0.07] disabled:opacity-40">
              <IconChevronRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}