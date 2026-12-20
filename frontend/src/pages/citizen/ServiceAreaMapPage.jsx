import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MAP_CREW_UNITS, MAP_MARKERS, MAP_ZONES } from '@/data/citizenMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import {
  IconCheckCircle,
  IconEye,
  IconMapPin,
  IconRadar,
  IconTarget,
} from '@/components/auth/AuthIcons';
import {
  IconAlertTriangle,
  IconCompass,
  IconLayers,
  IconPlus,
  IconSearch,
  IconWrench,
} from '@/components/citizen/CitizenIcons';

export default function ServiceAreaMapPage() {
  const [activeZoneId, setActiveZoneId] = useState('H-12');
  const [showBoundary, setShowBoundary] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showCrews, setShowCrews] = useState(true);
  const [showResolved, setShowResolved] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(MAP_MARKERS[0].id);
  const [zoom, setZoom] = useState(1);
  const [tilt3d, setTilt3d] = useState(true);

  const activeZone = useMemo(
    () => MAP_ZONES.find((z) => z.id === activeZoneId) ?? MAP_ZONES[0],
    [activeZoneId]
  );

  const selectedMarker = useMemo(
    () => MAP_MARKERS.find((m) => m.id === selectedId) ?? MAP_MARKERS[0],
    [selectedId]
  );

  const visibleMarkers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MAP_MARKERS.filter((m) => {
      if (!showResolved && m.category === 'resolved') return false;
      if (q && !m.id.toLowerCase().includes(q) && !m.title.toLowerCase().includes(q) && !m.type.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [showResolved, search]);

  const circumference = 2 * Math.PI * 20;
  const slaOffset = circumference - (activeZone.sla / 100) * circumference;

  const refocus = () => {
    setZoom(1);
    setShowBoundary(true);
    setTilt3d(true);
  };

  return (
    <div className="dash-stagger flex flex-col gap-4">
      {/* Top telemetry metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-3 py-1 font-semibold text-brand-cyan">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan motion-reduce:animate-none" />
            Geospatial Telemetry Feed // ISB-MUNI-CAD
          </span>
          <span className="hidden text-[#8f8a9f] md:inline">
            Refresh: 850ms &bull; EPSG:3857 (WGS 84 / Pseudo-Mercator)
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[#c9c4d8]">
          <IconTarget className="h-3.5 w-3.5 text-brand-cyan" />
          {activeZone.name} Radial {activeZone.coords}
        </span>
      </div>

      {/* Control toolbar */}
      <section className="dash-glass-card flex flex-col gap-3 rounded-2xl p-4">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {/* Zone selector */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
              <IconLayers className="h-3.5 w-3.5 text-violet-300" />
              <label htmlFor="active-zone-select" className="sr-only">Active Zone</label>
              <select
                id="active-zone-select"
                value={activeZoneId}
                onChange={(e) => setActiveZoneId(e.target.value)}
                className="border-0 bg-transparent py-0.5 pl-0 pr-7 font-mono text-xs font-semibold text-white focus:outline-none focus:ring-0"
              >
                {MAP_ZONES.map((z) => (
                  <option key={z.id} value={z.id} className="bg-[#121118] text-white">
                    Active Zone: {z.name} ({z.subtitle})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search cleanly fitted without overlap */}
          <div className="relative w-full lg:w-72">
            <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8f8a9f]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search report ID or landmark..."
              className="w-full rounded-full border border-white/[0.08] bg-[#121118] py-1.5 pl-9 pr-4 text-xs text-white placeholder:text-[#726d82] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
            />
          </div>
        </div>

        {/* Layer toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBoundary((v) => !v)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                showBoundary
                  ? 'border-violet-400/45 bg-violet-500/20 text-violet-200'
                  : 'border-white/10 bg-white/[0.03] text-[#9e99ae]'
              }`}
            >
              Boundary <span className="ml-1 text-white">{showBoundary ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHeatmap((v) => !v)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                showHeatmap
                  ? 'border-brand-magenta/45 bg-brand-magenta/20 text-[#ffd6fb]'
                  : 'border-white/10 bg-white/[0.03] text-[#9e99ae]'
              }`}
            >
              Density Heatmap <span className="ml-1 text-white">{showHeatmap ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCrews((v) => !v)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                showCrews
                  ? 'border-brand-cyan/45 bg-brand-cyan/15 text-brand-cyan'
                  : 'border-white/10 bg-white/[0.03] text-[#9e99ae]'
              }`}
            >
              Crew Units (3) <span className="ml-1 font-bold">{showCrews ? 'LIVE' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResolved((v) => !v)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                showResolved
                  ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                  : 'border-white/10 bg-white/[0.03] text-[#9e99ae]'
              }`}
            >
              Resolved (42)
            </button>
          </div>

          <div className="hidden flex-wrap items-center gap-2 font-mono text-[10px] xl:flex">
            <span className="inline-flex items-center gap-1 rounded-full border border-red-400/25 bg-red-500/10 px-2.5 py-0.5 text-red-200">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> Critical (8)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/25 bg-violet-500/10 px-2.5 py-0.5 text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f3a8ff]" /> Moderate (14)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-2.5 py-0.5 text-brand-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" /> Crews (3)
            </span>
          </div>
        </div>
      </section>

      {/* Main map + inspector grid (clean non-overlapping responsive layout) */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Interactive Tactical Map Frame */}
        <section className="relative min-h-[520px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#06060b] shadow-2xl xl:col-span-8">
          <div
            className="relative h-full min-h-[520px] w-full origin-center transition-transform duration-500 ease-out"
            style={{
              transform: `scale(${zoom}) ${tilt3d ? 'perspective(1200px) rotateX(6deg)' : ''}`,
            }}
          >
            <svg viewBox="0 0 800 540" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <pattern id="tacticalGrid" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="0.7" />
                </pattern>
                <filter id="neonGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="heatRed" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(232,28,255,0.52)" />
                  <stop offset="55%" stopColor="rgba(239,68,68,0.22)" />
                  <stop offset="100%" stopColor="rgba(239,68,68,0)" />
                </radialGradient>
                <radialGradient id="heatCyan" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(24,200,255,0.38)" />
                  <stop offset="100%" stopColor="rgba(24,200,255,0)" />
                </radialGradient>
              </defs>

              <rect width="800" height="540" fill="#07070c" />
              <rect width="800" height="540" fill="url(#tacticalGrid)" />

              {/* Subtle topographic contours */}
              <ellipse cx="420" cy="270" rx="340" ry="200" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 6" />
              <ellipse cx="420" cy="270" rx="220" ry="130" fill="none" stroke="rgba(255,255,255,0.04)" />

              {/* Glowing arterial highway beams (matching Stitch screenshot) */}
              <path
                d="M150 0 L485 540"
                fill="none"
                stroke="#9a6bff"
                strokeWidth="4"
                opacity="0.7"
                filter="url(#neonGlow)"
              />
              <path
                d="M0 165 L800 315"
                fill="none"
                stroke="#18C8FF"
                strokeWidth="4"
                opacity="0.75"
                filter="url(#neonGlow)"
              />
              <path d="M250 110 L215 540" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <path d="M620 40 L580 540" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

              {/* Optional Density Heatmap */}
              {showHeatmap && (
                <g>
                  <circle cx="496" cy="222" r="95" fill="url(#heatRed)" />
                  <circle cx="445" cy="378" r="85" fill="url(#heatRed)" />
                  <circle cx="340" cy="295" r="90" fill="url(#heatCyan)" />
                </g>
              )}

              {/* CDA Service Area Boundary Polygon */}
              {showBoundary && (
                <polygon
                  points="232,126 602,158 552,436 178,412"
                  fill="rgba(24,200,255,0.06)"
                  stroke="#6ad3ff"
                  strokeWidth="2"
                  strokeDasharray="8 5"
                  filter="url(#neonGlow)"
                />
              )}

              {/* Labels */}
              <text x="278" y="114" fill="rgba(106,211,255,0.7)" fontSize="10" fontFamily="monospace">
                KASHMIR HIGHWAY ARTERIAL (WESTBOUND)
              </text>
              <text x="348" y="405" fill="rgba(255,255,255,0.45)" fontSize="9.5" fontFamily="monospace">
                {activeZone.name.toUpperCase()} CDA PERIMETER BOUNDARY
              </text>
              <text x="155" y="472" fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="monospace">
                SECTOR I-12 (SOUTH)
              </text>
            </svg>

            {/* Interactive hazard pins */}
            {visibleMarkers.map((marker) => {
              const isSelected = marker.id === selectedMarker.id;
              const isCritical = marker.category === 'critical';
              const isResolved = marker.category === 'resolved';

              return (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => setSelectedId(marker.id)}
                  aria-label={`Inspect ${marker.id}: ${marker.type}`}
                  style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  {isSelected && (
                    <span
                      className={`absolute -inset-3 animate-ping rounded-full opacity-60 motion-reduce:animate-none ${
                        isCritical ? 'bg-red-400' : isResolved ? 'bg-brand-cyan' : 'bg-violet-400'
                      }`}
                    />
                  )}
                  <span
                    className={[
                      'relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-200 group-hover:scale-110',
                      isSelected ? 'scale-125 border-white' : 'border-white/60',
                      isCritical
                        ? 'bg-red-500/85 text-white shadow-[0_0_18px_rgba(239,68,68,0.65)]'
                        : isResolved
                          ? 'bg-brand-cyan/80 text-[#04141b] shadow-[0_0_14px_rgba(24,200,255,0.55)]'
                          : 'bg-[#8b73ff]/85 text-white shadow-[0_0_16px_rgba(139,115,255,0.6)]',
                    ].join(' ')}
                  >
                    {isCritical ? (
                      <IconAlertTriangle className="h-3.5 w-3.5" />
                    ) : isResolved ? (
                      <IconCheckCircle className="h-3.5 w-3.5" />
                    ) : (
                      <IconMapPin className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              );
            })}

            {/* Live Crew Unit Pills */}
            {showCrews &&
              MAP_CREW_UNITS.map((unit) => (
                <div
                  key={unit.id}
                  style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
                  className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[9px] font-bold shadow-lg ${
                    unit.active
                      ? 'border border-brand-cyan/60 bg-brand-cyan/90 text-[#04141b] shadow-[0_0_18px_rgba(24,200,255,0.55)]'
                      : 'border border-white/15 bg-black/80 text-brand-cyan'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <IconWrench className="h-2.5 w-2.5" />
                    {unit.label}
                  </span>
                </div>
              ))}
          </div>

          {/* Bottom-left tactical compass badge */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-3 py-1.5 font-mono text-[10px] text-[#d6d2e2] backdrop-blur">
            <IconCompass className="h-3.5 w-3.5 text-brand-cyan" />
            <span>NORTH 000° | {tilt3d ? 'TILT 35° TACTICAL' : 'FLAT 2D VIEW'}</span>
          </div>

          {/* Bottom-right map controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white backdrop-blur transition hover:border-brand-cyan/50 hover:text-brand-cyan"
            >
              <IconPlus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/80 font-mono text-base font-bold text-white backdrop-blur transition hover:border-brand-cyan/50 hover:text-brand-cyan"
            >
              &minus;
            </button>
            <button
              type="button"
              onClick={refocus}
              aria-label="Recenter map"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/80 text-brand-cyan backdrop-blur transition hover:border-brand-cyan/50"
            >
              <IconTarget className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTilt3d((v) => !v)}
              aria-label="Toggle 3D tilt"
              className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[10px] font-bold backdrop-blur transition ${
                tilt3d
                  ? 'border-brand-cyan/50 bg-brand-cyan/20 text-brand-cyan'
                  : 'border-white/15 bg-black/80 text-[#c9c4d8]'
              }`}
            >
              3D
            </button>
          </div>
        </section>

        {/* Right Inspector & Sector Diagnostics Panel */}
        <aside className="dash-glass-card flex flex-col justify-between gap-5 rounded-3xl p-5 xl:col-span-4">
          <div className="space-y-4">
            {/* Inspector Node header */}
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                <span className="h-2 w-2 rounded-full bg-red-400 shadow-[0_0_8px_#f87171]" />
                Inspector // #{selectedMarker.id}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                  selectedMarker.severity === 'High'
                    ? 'bg-red-500/20 text-red-200 border border-red-400/35'
                    : selectedMarker.severity === 'Medium'
                      ? 'bg-amber-500/20 text-amber-200 border border-amber-400/35'
                      : 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30'
                }`}
              >
                {selectedMarker.severity} Severity
              </span>
            </div>

            {/* Selected hazard visual preview */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121118] p-3">
              <div className="flex items-center gap-3">
                <HazardThumb type={selectedMarker.thumbType} badge={`${selectedMarker.confidence}%`} />
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded bg-brand-cyan/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-brand-cyan">
                    AI Confidence: {selectedMarker.confidence}%
                  </span>
                  <p className="mt-1.5 text-xs font-semibold leading-snug text-white">
                    {selectedMarker.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Spec grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Defect Type</div>
                <div className="mt-1 font-semibold text-white">{selectedMarker.type}</div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Est. Dimensions</div>
                <div className="mt-1 font-mono text-[11px] font-semibold text-white">{selectedMarker.dimensions}</div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Dispatch Status</div>
                <div className="mt-1 font-mono text-[11px] font-semibold text-brand-cyan">
                  &bull; {selectedMarker.dispatchStatus}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Repair Window</div>
                <div className="mt-1 font-mono text-[11px] font-semibold text-white">
                  {selectedMarker.repairWindow}
                </div>
              </div>
            </div>

            <Link
              to={`/citizen/reports/${selectedMarker.id}`}
              className="btn-cyber-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b73ff] to-[#6f57f0] px-5 py-3 font-mono text-xs font-bold text-white shadow-[0_0_24px_rgba(123,92,255,0.4)] transition hover:scale-[1.01] hover:brightness-110"
            >
              <IconEye className="h-4 w-4" />
              <span>Audit Work Order</span>
            </Link>

            {/* Sector diagnostics */}
            <div className="border-t border-white/[0.06] pt-4">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider">
                <span className="text-[#c9c4d8]">{activeZone.name} Diagnostics</span>
                <span className="text-brand-cyan">CDA Real-Time</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Monitored Area</div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold text-white">
                    {activeZone.area} <span className="text-xs font-normal text-[#8f8a9f]">km²</span>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Road Network</div>
                  <div className="mt-0.5 font-mono text-lg font-extrabold text-white">
                    {activeZone.roads} <span className="text-xs font-normal text-[#8f8a9f]">km total</span>
                  </div>
                </div>
              </div>

              {/* Weekly reports & circular SLA gauge */}
              <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
                <div>
                  <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Weekly Citizen Reports</div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="font-mono text-xl font-extrabold text-white">
                      {activeZone.weeklyReports}
                    </span>
                    <span className="rounded-full bg-brand-cyan/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-brand-cyan">
                      {activeZone.sla}% within 24h SLA
                    </span>
                  </div>
                </div>

                <div className="relative h-12 w-12 shrink-0">
                  <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90" aria-hidden="true">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="#18C8FF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={slaOffset}
                      className="transition-all duration-700"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-white">
                    {activeZone.sla}%
                  </span>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#9e99ae]">Active Maintenance Crews:</span>
                  <span className="text-white">&bull; {activeZone.crews} Units Operating</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9e99ae]">Geofence Integrity:</span>
                  <span className="text-brand-cyan">100% Active CDA Coverage</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={refocus}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:border-brand-cyan/40 hover:bg-white/[0.1]"
          >
            <IconRadar className="h-4 w-4 text-brand-cyan" />
            <span>Refocus Sector Boundary</span>
          </button>
        </aside>
      </div>

      {/* Bottom neighboring sector selector strip */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Adjacent sectors">
        {MAP_ZONES.filter((z) => z.id !== 'H-12').map((zone) => {
          const active = zone.id === activeZoneId;
          const badgeTone =
            zone.tone === 'red'
              ? 'bg-red-500/20 text-red-200 border-red-400/35'
              : zone.tone === 'cyan'
                ? 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30'
                : 'bg-white/[0.08] text-[#d6d2e2] border-white/15';

          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveZoneId(zone.id)}
              className={[
                'dash-glass-card flex items-center justify-between gap-3 rounded-2xl p-4 text-left transition-all hover:-translate-y-0.5',
                active ? 'border-brand-cyan/50 bg-brand-cyan/[0.08]' : '',
              ].join(' ')}
            >
              <div className="min-w-0">
                <div className="font-mono text-xs font-bold text-white">{zone.name}</div>
                <div className="mt-0.5 truncate text-[11px] text-[#9e99ae]">{zone.subtitle}</div>
              </div>
              <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold ${badgeTone}`}>
                {zone.hazardsCount} {zone.tone === 'red' ? 'Active' : 'Hazards'}
              </span>
            </button>
          );
        })}
      </section>
    </div>
  );
}
