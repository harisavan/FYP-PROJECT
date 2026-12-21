import { IconSearch } from '@/components/citizen/CitizenIcons';
import { SEVERITY_LIST, STATUS_LIST, TYPE_LABEL, TYPE_LIST } from '@/data/adminMockData';

export const RANGE_OPTIONS = [
  { value: 'all', label: 'Any time' },
  { value: '0', label: 'Today' },
  { value: '6', label: 'Last 7 days' },
  { value: '29', label: 'Last 30 days' },
];

export const DEFAULT_FILTERS = { query: '', severity: 'all', status: 'all', type: 'all', range: 'all' };

function FilterSelect({ id, label, value, onChange, options }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-2.5 pl-3 pr-8 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#1d1c22]">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Filters for the Hazards List: severity, date range, status, type (FR-ADM-02) + search */
export default function HazardFilters({ filters, onChange, onReset, resultCount, total }) {
  const set = (key) => (value) => onChange({ [key]: value });
  const dirty = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return (
    <section className="dash-glass-card space-y-4 rounded-2xl p-4 sm:p-5" aria-label="Filters">
      <label className="relative block">
        <span className="sr-only">Search hazards</span>
        <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
        <input
          type="search"
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
          placeholder="Search by hazard ID, place, sector or reporter"
          className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 py-3 pl-10 pr-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
        />
      </label>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <FilterSelect id="f-severity" label="Severity" value={filters.severity} onChange={set('severity')} options={[{ value: 'all', label: 'All severities' }, ...SEVERITY_LIST.map((s) => ({ value: s, label: s }))]} />
        <FilterSelect id="f-status" label="Status" value={filters.status} onChange={set('status')} options={[{ value: 'all', label: 'All statuses' }, ...STATUS_LIST.map((s) => ({ value: s, label: s }))]} />
        <FilterSelect id="f-type" label="Hazard type" value={filters.type} onChange={set('type')} options={[{ value: 'all', label: 'All types' }, ...TYPE_LIST.map((t) => ({ value: t, label: TYPE_LABEL[t] }))]} />
        <FilterSelect id="f-range" label="Date" value={filters.range} onChange={set('range')} options={RANGE_OPTIONS} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-[#8f8a9f]" aria-live="polite">
          Showing {resultCount} of {total} hazards
        </p>
        <button type="button" onClick={onReset} disabled={!dirty} className="font-mono text-[11px] font-semibold text-brand-cyan hover:underline disabled:cursor-not-allowed disabled:text-[#6f6b7d] disabled:no-underline">
          Reset filters
        </button>
      </div>
    </section>
  );
}