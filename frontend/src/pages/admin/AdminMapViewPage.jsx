import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { SEVERITY_LIST, STATUS_LIST, TYPE_LABEL, TYPE_LIST } from '@/data/adminMockData';
import { MAP_HAZARDS } from '@/data/adminDetailData';
import { PageHeader, SeverityPill } from '@/components/shared/SharedUi';
import { AiStatusPill, HazardStatusPill, TypePill } from '@/components/admin/AdminUi';
import SchematicMap, { MapLegend } from '@/components/admin/SchematicMap';

const card = 'dash-glass-card rounded-2xl p-5';

function CheckGroup({ title, options, value, onToggle }) {
  return (
    <fieldset>
      <legend className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">{title}</legend>
      <div className="space-y-1.5">
        {options.map((o) => (
          <label key={o.key} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-[#d6d2e2] hover:bg-white/[0.05]">
            <input type="checkbox" checked={value[o.key]} onChange={() => onToggle(o.key)} className="h-4 w-4 rounded border-white/20 bg-transparent text-brand-violet focus:ring-brand-violet/40" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const allOn = (keys) => Object.fromEntries(keys.map((k) => [k, true]));

// FR-MAP-01..04: coloured pins, boundary overlay, pin summary card, filters by type / severity / status
export default function AdminMapViewPage() {
  const [types, setTypes] = useState(allOn(TYPE_LIST));
  const [severities, setSeverities] = useState(allOn(SEVERITY_LIST));
  const [statuses, setStatuses] = useState({ ...allOn(STATUS_LIST), Rejected: false });
  const [boundary, setBoundary] = useState(true);
  const [selectedId, setSelectedId] = useState('SPOT-9821');

  const toggle = (setter) => (key) => setter((v) => ({ ...v, [key]: !v[key] }));

  const visible = useMemo(() => MAP_HAZARDS.filter((h) => types[h.type] && severities[h.severity] && statuses[h.status]), [types, severities, statuses]);
  const selected = visible.find((h) => h.id === selectedId) ?? null;

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader eyebrow="GIS" title="Admin Map View" subtitle="All hazards inside the service area. Red is High, yellow is Medium and green is Resolved. Select a pin to see its summary." />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Filters */}
        <aside className={`${card} space-y-5 lg:col-span-1`} aria-label="Map filters">
          <CheckGroup title="Hazard type" options={TYPE_LIST.map((t) => ({ key: t, label: TYPE_LABEL[t] }))} value={types} onToggle={toggle(setTypes)} />
          <CheckGroup title="Severity" options={SEVERITY_LIST.map((s) => ({ key: s, label: s }))} value={severities} onToggle={toggle(setSeverities)} />
          <CheckGroup title="Status" options={STATUS_LIST.map((s) => ({ key: s, label: s }))} value={statuses} onToggle={toggle(setStatuses)} />
          <label className="flex cursor-pointer items-center gap-2.5 border-t border-white/[0.08] pt-4 text-sm text-[#d6d2e2]">
            <input type="checkbox" checked={boundary} onChange={() => setBoundary((b) => !b)} className="h-4 w-4 rounded border-white/20 bg-transparent text-brand-violet focus:ring-brand-violet/40" />
            Show service-area boundary
          </label>
          <p className="font-mono text-[11px] text-[#8f8a9f]" aria-live="polite">
            Showing {visible.length} of {MAP_HAZARDS.length} hazards
          </p>
        </aside>

        {/* Map + summary */}
        <div className="space-y-4 lg:col-span-3">
          <section className="dash-glass-card overflow-hidden rounded-2xl" aria-label="Map">
            <SchematicMap pins={visible} selectedId={selected?.id} onSelect={setSelectedId} showBoundary={boundary} label="Hazard map. Use Tab to move between pins and Enter to select." />
            <div className="border-t border-white/[0.06] px-5 py-3">
              <MapLegend />
            </div>
          </section>

          <section className={card} aria-labelledby="summary-title" aria-live="polite">
            <h2 id="summary-title" className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Pin summary
            </h2>
            {selected ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-brand-cyan">#{selected.id}</span>
                    <TypePill type={selected.type} />
                    <SeverityPill level={selected.severity} />
                    <HazardStatusPill status={selected.status} />
                    <AiStatusPill aiStatus={selected.aiStatus} />
                  </div>
                  <p className="mt-2 text-base font-semibold text-white">
                    {selected.location}, {selected.sector}
                  </p>
                  <p className="font-mono text-[11px] text-[#8f8a9f]">
                    {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)} &bull; {selected.reporter} &bull; {selected.when}
                    {selected.reports > 1 ? ` \u2022 ${selected.reports} merged reports` : ''}
                  </p>
                </div>
                <Link
                  to={ROUTES.ADMIN_HAZARD_DETAIL.replace(':id', selected.id)}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-hero-cta px-5 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
                >
                  Open hazard
                </Link>
              </div>
            ) : (
              <p className="text-sm text-[#a9a4b8]">Select a pin on the map, or pick a hazard from the list below.</p>
            )}
          </section>

          <section className={card} aria-labelledby="list-title">
            <h2 id="list-title" className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Hazards on the map
            </h2>
            {visible.length === 0 ? (
              <p className="text-sm text-[#a9a4b8]">No hazard matches the filters.</p>
            ) : (
              <ul className="grid max-h-72 gap-2 overflow-y-auto sm:grid-cols-2">
                {visible.map((h) => (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(h.id)}
                      aria-pressed={h.id === selected?.id}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                        h.id === selected?.id ? 'border-brand-violet/50 bg-brand-violet/15 text-white' : 'border-white/[0.06] bg-white/[0.02] text-[#d6d2e2] hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono text-xs text-brand-cyan">#{h.id}</span> {h.location}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase text-[#8f8a9f]">{h.severity}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}