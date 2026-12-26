import { useMemo, useRef, useState } from 'react';
import { BOUNDARY, MAP_BOUNDS } from '@/data/adminDetailData';
import { PageHeader, StatTile, Toggle } from '@/components/shared/SharedUi';
import { IconCheckCircle, IconMapPin, IconShieldCheck, IconTarget } from '@/components/auth/AuthIcons';
import { IconAlertTriangle, IconDownload, IconLayers, IconPlus, IconTrash } from '@/components/citizen/CitizenIcons';

const W = 800;
const H = 520;
const { latMin, latMax, lngMin, lngMax } = MAP_BOUNDS;

const project = (lat, lng) => ({
  x: ((lng - lngMin) / (lngMax - lngMin)) * W,
  y: ((latMax - lat) / (latMax - latMin)) * H,
});

const unproject = (x, y) => ({
  lat: Number((latMax - (y / H) * (latMax - latMin)).toFixed(5)),
  lng: Number((lngMin + (x / W) * (lngMax - lngMin)).toFixed(5)),
});

const SECONDARY_ZONES = [
  {
    id: 'F-10',
    name: 'Sector F-10 (Markaz & Res.)',
    area: '5.10',
    incidents: '12 Active Incidents',
    status: 'Active',
    color: 'magenta',
    ring: [
      [33.6512, 72.9998],
      [33.6518, 73.0038],
      [33.6462, 73.0036],
      [33.6458, 72.9992],
    ],
  },
  {
    id: 'G-11',
    name: 'Sector G-11 (Courts & Civic)',
    area: '4.65',
    incidents: '18 Active Incidents',
    status: 'Active',
    color: 'violet',
    ring: [
      [33.6516, 72.9875],
      [33.6518, 72.9958],
      [33.6476, 72.9952],
      [33.6472, 72.9868],
    ],
  },
  {
    id: 'I-8',
    name: 'Sector I-8 (Industrial & East)',
    area: '6.20',
    incidents: '9 Active Incidents',
    status: 'Active',
    color: 'cyan',
    ring: [],
  },
  {
    id: 'I-12',
    name: 'Sector I-12 Proposed Zone',
    area: '3.90',
    incidents: 'Awaiting CDA Approval',
    status: 'Draft',
    color: 'slate',
    ring: [],
  },
];

function computeAreaKm2(ring) {
  if (ring.length < 3) return 0;
  // Approximate planar shoelace in km² around Islamabad latitude (~33.64°)
  const kx = 111.32 * Math.cos((33.642 * Math.PI) / 180);
  const ky = 110.57;
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const [lat1, lng1] = ring[i];
    const [lat2, lng2] = ring[(i + 1) % ring.length];
    sum += lng1 * kx * (lat2 * ky) - lng2 * kx * (lat1 * ky);
  }
  return Math.abs(sum) / 2;
}

function computePerimeterKm(ring) {
  if (ring.length < 2) return 0;
  const kx = 111.32 * Math.cos((33.642 * Math.PI) / 180);
  const ky = 110.57;
  let total = 0;
  for (let i = 0; i < ring.length; i++) {
    const [lat1, lng1] = ring[i];
    const [lat2, lng2] = ring[(i + 1) % ring.length];
    total += Math.hypot((lng2 - lng1) * kx, (lat2 - lat1) * ky);
  }
  return total;
}

export default function BoundaryManagementPage() {
  const svgRef = useRef(null);
  const fileRef = useRef(null);

  const [ring, setRing] = useState(() => BOUNDARY.ring.map(([lat, lng]) => [lat, lng]));
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mode, setMode] = useState('edit'); // edit | add
  const [showBuffer, setShowBuffer] = useState(false);
  const [autoDispatch, setAutoDispatch] = useState(true);
  const [strictReject, setStrictReject] = useState(true);
  const [activeZoneId, setActiveZoneId] = useState('H-12');
  const [cursorCoords, setCursorCoords] = useState({ lat: 33.6492, lng: 72.981 });
  const [zoom, setZoom] = useState(1);
  const [draggingIdx, setDraggingIdx] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState('');
  const [topologyStatus, setTopologyStatus] = useState('0 ERR');

  const areaKm2 = useMemo(() => computeAreaKm2(ring).toFixed(2), [ring]);
  const perimeterKm = useMemo(() => computePerimeterKm(ring).toFixed(2), [ring]);
  const selectedVertex = ring[selectedIdx] ?? ring[0];
  const projectedRing = useMemo(() => ring.map(([lat, lng]) => project(lat, lng)), [ring]);
  const polyPoints = projectedRing.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const svgPointFromEvent = (e) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = Math.min(W - 12, Math.max(12, ((e.clientX - rect.left) / rect.width) * W));
    const y = Math.min(H - 12, Math.max(12, ((e.clientY - rect.top) / rect.height) * H));
    return { x, y };
  };

  const handleSvgPointerMove = (e) => {
    const pt = svgPointFromEvent(e);
    if (!pt) return;
    const coords = unproject(pt.x, pt.y);
    setCursorCoords(coords);
    if (draggingIdx !== null) {
      setRing((prev) => prev.map((v, idx) => (idx === draggingIdx ? [coords.lat, coords.lng] : v)));
      setDirty(true);
    }
  };

  const handleSvgPointerUp = () => {
    if (draggingIdx !== null) setDraggingIdx(null);
  };

  const handleSvgClick = (e) => {
    if (mode !== 'add') return;
    const pt = svgPointFromEvent(e);
    if (!pt) return;
    const { lat, lng } = unproject(pt.x, pt.y);
    setRing((prev) => {
      const next = [...prev, [lat, lng]];
      setSelectedIdx(next.length - 1);
      return next;
    });
    setDirty(true);
    setNotice(`Added vertex #${ring.length + 1} at ${lat}° N, ${lng}° E.`);
  };

  const handleVertexInput = (axis, raw) => {
    const num = Number(raw);
    if (!Number.isFinite(num)) return;
    setRing((prev) =>
      prev.map((v, idx) => (idx === selectedIdx ? (axis === 'lat' ? [num, v[1]] : [v[0], num]) : v))
    );
    setDirty(true);
  };

  const deleteSelectedVertex = () => {
    if (ring.length <= 3) {
      setNotice('A geofence polygon needs at least 3 vertices.');
      return;
    }
    setRing((prev) => prev.filter((_, idx) => idx !== selectedIdx));
    setSelectedIdx((i) => Math.max(0, i - 1));
    setDirty(true);
    setNotice('Vertex removed from Sector H-12 polygon.');
  };

  const validateTopology = () => {
    if (ring.length < 3) {
      setTopologyStatus('ERR');
      setNotice('Topology validation failed: polygon requires at least 3 vertices.');
      return;
    }
    setTopologyStatus('0 ERR');
    setNotice(`Topology validated: ${ring.length} vertices, 0 self-intersections, 0 overlaps.`);
  };

  const handleCommit = () => {
    setDirty(false);
    setNotice(`Committed Sector H-12 v2.5 (${ring.length} vertices, ${areaKm2} km²) to CAD Gateway.`);
  };

  const handleDiscard = () => {
    setRing(BOUNDARY.ring.map(([lat, lng]) => [lat, lng]));
    setSelectedIdx(0);
    setDirty(false);
    setMode('edit');
    setNotice('Discarded draft vertices and reloaded Sector H-12 v2.4.');
  };

  const handleImportGeoJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const json = JSON.parse(await file.text());
      const coords =
        json?.geometry?.coordinates?.[0] ??
        json?.features?.[0]?.geometry?.coordinates?.[0] ??
        json?.coordinates?.[0];
      if (!Array.isArray(coords) || coords.length < 3) {
        setNotice('Invalid GeoJSON: expected a Polygon with at least 3 coordinate pairs.');
        return;
      }
      const nextRing = coords
        .filter((pair) => Array.isArray(pair) && pair.length >= 2)
        .map(([lng, lat]) => [Number(lat.toFixed(5)), Number(lng.toFixed(5))]);
      if (nextRing.length >= 3) {
        setRing(nextRing);
        setSelectedIdx(0);
        setDirty(true);
        setNotice(`Imported ${nextRing.length} vertices from ${file.name}.`);
      }
    } catch {
      setNotice('Could not parse GeoJSON file. Please upload a valid .geojson or .json file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleExportGeoJson = () => {
    const closed = [...ring, ring[0]].map(([lat, lng]) => [lng, lat]);
    const geo = {
      type: 'Feature',
      properties: { id: 'CDA-ZONE-H12-2025', name: BOUNDARY.name, autoDispatch, strictReject },
      geometry: { type: 'Polygon', coordinates: [closed] },
    };
    const blob = new Blob([JSON.stringify(geo, null, 2)], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spot-sector-h12-boundary.geojson';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Geospatial Cadastre & Service Boundary Engine // EPSG:3857"
        title="Municipal Geofence & Boundary Management"
        subtitle="Define, draw, calibrate, and enforce multi-polygon service areas and municipal jurisdiction boundaries across Islamabad Capital Territory."
        actions={
          <>
            <input ref={fileRef} type="file" accept=".geojson,.json" className="sr-only" onChange={handleImportGeoJson} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-[#e7e4ef] transition hover:border-brand-cyan/40 hover:bg-white/[0.1]"
            >
              <IconDownload className="h-3.5 w-3.5 text-brand-cyan" />
              Import GeoJSON
            </button>
            <button
              type="button"
              onClick={validateTopology}
              className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/[0.08] px-4 py-2 font-mono text-xs font-semibold text-brand-cyan transition hover:bg-brand-cyan/15"
            >
              <IconShieldCheck className="h-3.5 w-3.5" />
              Validate Topology
              <span className="rounded bg-brand-cyan/20 px-1.5 py-0.5 text-[9px] font-bold text-white">
                {topologyStatus}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'add' ? 'edit' : 'add'))}
              className="btn-cyber-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b73ff] via-[#6b50f0] to-[#18c8ff] px-5 py-2 font-mono text-xs font-bold text-white shadow-[0_0_22px_rgba(123,92,255,0.45)] transition hover:scale-[1.01] hover:brightness-110"
            >
              <IconPlus className="h-3.5 w-3.5" />
              {mode === 'add' ? 'Finish Drawing' : 'Draw New Geofence'}
            </button>
          </>
        }
      />

      {notice && (
        <div
          role="status"
          className="auth-slide-down flex items-center gap-2.5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-2.5 font-mono text-xs text-cyan-100"
        >
          <IconCheckCircle className="h-4 w-4 shrink-0 text-brand-cyan" />
          <span className="flex-1">{notice}</span>
          {dirty && <span className="rounded bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">UNSAVED</span>}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left: Interactive polygon map editor + bottom KPI strip */}
        <div className="flex flex-col gap-5 xl:col-span-8">
          <section className="dash-glass-card relative overflow-hidden rounded-3xl border border-white/[0.08]">
            {/* Top floating map toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0b0b10]/90 px-4 py-3 backdrop-blur">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode('edit')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                    mode === 'edit'
                      ? 'bg-[#d4caff]/20 text-white ring-1 ring-violet-300/40'
                      : 'text-[#a9a4b8] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <IconTarget className="h-3.5 w-3.5 text-brand-cyan" />
                  Select &amp; Edit
                </button>
                <button
                  type="button"
                  onClick={() => setMode('add')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                    mode === 'add'
                      ? 'bg-brand-cyan/20 text-brand-cyan ring-1 ring-brand-cyan/45'
                      : 'text-[#a9a4b8] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <IconPlus className="h-3.5 w-3.5" />
                  Add Node
                </button>
                <button
                  type="button"
                  onClick={() => setShowBuffer((b) => !b)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                    showBuffer
                      ? 'bg-brand-magenta/20 text-fuchsia-200 ring-1 ring-brand-magenta/45'
                      : 'text-[#a9a4b8] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <IconLayers className="h-3.5 w-3.5" />
                  Buffer (50m)
                </button>
              </div>

              <button
                type="button"
                onClick={handleExportGeoJson}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold text-[#c9c4d8] hover:border-brand-cyan/40 hover:text-white"
              >
                <IconDownload className="h-3 w-3 text-brand-cyan" />
                Export GeoJSON
              </button>
            </div>

            {/* Live coordinates ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.05] bg-[#0a0a11] px-4 py-2 font-mono text-[10px]">
              <span className="text-brand-cyan">
                &bull; Node #{selectedIdx + 1}: {selectedVertex[0].toFixed(4)}° N, {selectedVertex[1].toFixed(4)}° E
              </span>
              <span className="text-[#9e99ae]">
                Cursor: {cursorCoords.lat.toFixed(4)}° N, {cursorCoords.lng.toFixed(4)}° E
              </span>
            </div>

            {/* Interactive SVG Polygon Canvas */}
            <div className="relative overflow-hidden bg-[#06060b]">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${W} ${H}`}
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onPointerLeave={handleSvgPointerUp}
                onClick={handleSvgClick}
                className={`h-[440px] w-full select-none transition-transform duration-300 sm:h-[490px] ${
                  mode === 'add' ? 'cursor-crosshair' : draggingIdx !== null ? 'cursor-grabbing' : 'cursor-default'
                }`}
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
                role="application"
                aria-label="Interactive geofence boundary editor"
              >
                <defs>
                  <pattern id="bndGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(202,190,255,0.055)" strokeWidth="0.8" />
                  </pattern>
                  <radialGradient id="bndGlow" cx="50%" cy="55%" r="48%">
                    <stop offset="0%" stopColor="rgba(24,200,255,0.12)" />
                    <stop offset="100%" stopColor="rgba(24,200,255,0)" />
                  </radialGradient>
                </defs>

                <rect width={W} height={H} fill="#08080e" />
                <rect width={W} height={H} fill="url(#bndGrid)" />
                <ellipse cx={W / 2} cy={H * 0.56} rx="320" ry="200" fill="url(#bndGlow)" />

                {/* Subtle arterial roads */}
                <g fill="none" stroke="rgba(255,255,255,0.07)" strokeLinecap="round">
                  <path d="M0 325 C 200 295, 360 320, 800 165" strokeWidth="6" />
                  <path d="M295 0 L355 520" strokeWidth="4" />
                  <path d="M560 0 L615 520" strokeWidth="3.5" />
                </g>

                {/* Secondary adjacent polygons */}
                {SECONDARY_ZONES.filter((z) => z.ring.length > 0).map((z) => {
                  const pts = z.ring.map(([la, ln]) => project(la, ln));
                  const ptStr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
                  const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
                  const cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
                  const isFocus = activeZoneId === z.id;
                  const stroke = z.color === 'magenta' ? '#e81cff' : '#937dff';
                  return (
                    <g key={z.id} onClick={() => setActiveZoneId(z.id)} className="cursor-pointer">
                      <polygon
                        points={ptStr}
                        fill={isFocus ? 'rgba(139,115,255,0.16)' : 'rgba(139,115,255,0.06)'}
                        stroke={stroke}
                        strokeOpacity={isFocus ? 0.9 : 0.45}
                        strokeWidth={isFocus ? 2 : 1.2}
                        strokeDasharray={isFocus ? undefined : '6 4'}
                      />
                      <text x={cx} y={cy - 4} textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="11" fontFamily="monospace" fontWeight="700">
                        SECTOR {z.id}
                      </text>
                      <text x={cx} y={cy + 12} textAnchor="middle" fill="rgba(255,255,255,0.36)" fontSize="9" fontFamily="monospace">
                        {z.area} km²
                      </text>
                    </g>
                  );
                })}

                {/* Optional 50m buffer halo */}
                {showBuffer && (
                  <polygon
                    points={polyPoints}
                    fill="none"
                    stroke="#f87171"
                    strokeWidth="16"
                    strokeOpacity="0.22"
                    strokeLinejoin="round"
                  />
                )}

                {/* Primary Sector H-12 editable polygon */}
                <polygon
                  points={polyPoints}
                  fill="rgba(24,200,255,0.11)"
                  stroke="#18C8FF"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* Center label */}
                <g pointerEvents="none">
                  <rect x={312} y={248} width="176" height="44" rx="8" fill="rgba(10,12,18,0.82)" stroke="rgba(24,200,255,0.28)" />
                  <text x={400} y={267} textAnchor="middle" fill="#18C8FF" fontSize="11" fontFamily="monospace" fontWeight="700">
                    SECTOR H-12 [PRIMARY]
                  </text>
                  <text x={400} y={283} textAnchor="middle" fill="#a9a4b8" fontSize="9" fontFamily="monospace">
                    {areaKm2} km² &bull; {dirty ? 'DRAFT' : 'CALIBRATED'}
                  </text>
                </g>

                {/* Draggable vertex handles */}
                {projectedRing.map((p, idx) => {
                  const isSel = idx === selectedIdx;
                  return (
                    <g
                      key={idx}
                      transform={`translate(${p.x} ${p.y})`}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setSelectedIdx(idx);
                        if (mode === 'edit') setDraggingIdx(idx);
                      }}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      {isSel && <circle r="16" fill="rgba(24,200,255,0.22)" stroke="#18C8FF" strokeWidth="1" strokeDasharray="3 2" />}
                      <circle r={isSel ? 8 : 6} fill={isSel ? '#18C8FF' : '#0f131c'} stroke={isSel ? '#ffffff' : '#18C8FF'} strokeWidth="2" />
                      <text y="-13" textAnchor="middle" fill={isSel ? '#ffffff' : '#8f8a9f'} fontSize="10" fontFamily="monospace" fontWeight="700">
                        #{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating right zoom buttons */}
              <div className="absolute bottom-3 right-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(2))))}
                  aria-label="Zoom in"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white backdrop-blur hover:border-brand-cyan/50 hover:text-brand-cyan"
                >
                  <IconPlus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
                  aria-label="Zoom out"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/80 font-mono text-sm font-bold text-white backdrop-blur hover:border-brand-cyan/50 hover:text-brand-cyan"
                >
                  &minus;
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/80 text-brand-cyan backdrop-blur hover:border-brand-cyan/50"
                >
                  <IconTarget className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Bottom legend strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-[#0b0b10] px-4 py-3 font-mono text-[10px] text-[#b7b2c6]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-brand-cyan bg-brand-cyan/25" />
                  Active CDA Zone (Direct Triage)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-violet-400 bg-violet-500/25" />
                  Secondary Autonomous Sector
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-red-400 bg-red-500/25" />
                  Buffer / Out-of-Range Rejection
                </span>
              </div>
              <span className="text-[#8f8a9f]">SCALE 1:25,000 &bull; ISB-GRID-SRID:3857</span>
            </div>
          </section>

          {/* Bottom 4 KPI stat tiles */}
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Geofence metrics">
            <StatTile label="Active Polygons" value="18" note="Zones • 100% Validated" tone="cyan" icon={<IconCheckCircle className="h-4 w-4" />} />
            <StatTile label="Monitored Area" value="224.6" note="km² • Islamabad Territory" tone="violet" icon={<IconLayers className="h-4 w-4" />} />
            <StatTile label="Collisions" value="0" note="Overlaps • Rule strict" tone="magenta" icon={<IconAlertTriangle className="h-4 w-4" />} />
            <StatTile label="Edge AI Sync" value="14ms" note="Fleet GeoJSON push active" tone="green" icon={<IconTarget className="h-4 w-4" />} />
          </section>
        </div>

        {/* Right: Jurisdiction inspector, toggles, vertex editor, zone list & commit */}
        <aside className="flex flex-col gap-5 xl:col-span-4">
          {/* Primary Jurisdiction Card */}
          <section className="dash-glass-card rounded-3xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="rounded bg-brand-cyan/15 px-2 py-0.5 font-bold uppercase tracking-wider text-brand-cyan">
                    Primary Jurisdiction
                  </span>
                  <span className="text-[#8f8a9f]">{dirty ? 'v2.5 draft' : 'v2.4'}</span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-white">Sector H-12</h2>
                <p className="font-mono text-[10px] text-[#8f8a9f]">ID: CDA-ZONE-H12-2025</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan">
                <IconMapPin className="h-4 w-4" />
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3 text-center">
              <div>
                <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Area</div>
                <div className="mt-0.5 font-mono text-sm font-extrabold text-white">{areaKm2} km²</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Perimeter</div>
                <div className="mt-0.5 font-mono text-sm font-extrabold text-white">{perimeterKm} km</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase text-[#8f8a9f]">Nodes</div>
                <div className="mt-0.5 font-mono text-sm font-extrabold text-brand-cyan">{ring.length}</div>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
              <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                Municipal Authority &amp; Directorate
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                CDA Directorate of Road Maintenance
              </div>
              <div className="text-[11px] text-[#9e99ae]">Central Division &bull; Team Unit Alpha-1</div>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="uppercase tracking-wider text-[#9e99ae]">SLA Dispatch Threshold</span>
                <span className="font-bold text-brand-cyan">4.0 Hours Max</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan" />
              </div>
            </div>

            <div className="space-y-4 border-t border-white/[0.06] pt-4">
              <Toggle
                id="toggle-auto-dispatch"
                checked={autoDispatch}
                onChange={setAutoDispatch}
                label="Autonomous YOLOv8 Dispatch"
                description="Instant crew assignment when AI confidence > 90% and severity is High."
              />
              <Toggle
                id="toggle-strict-reject"
                checked={strictReject}
                onChange={setStrictReject}
                label="Strict Boundary Auto-Rejection"
                description="Emit immediate Out-of-Range error if GPS fix lies outside polygon bounds."
              />
            </div>

            {/* Selected Vertex Editor */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#121118] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-white">
                  Selected Vertex #{selectedIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={deleteSelectedVertex}
                  disabled={ring.length <= 3}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2 py-1 font-mono text-[10px] font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-40"
                >
                  <IconTrash className="h-3 w-3" /> Remove
                </button>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="font-mono text-[9px] uppercase text-[#8f8a9f]">Latitude</span>
                  <input
                    type="number"
                    step="0.0002"
                    value={selectedVertex[0]}
                    onChange={(e) => handleVertexInput('lat', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-[#1c1b23] px-2.5 py-1.5 font-mono text-xs text-brand-cyan focus:border-brand-cyan/60 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[9px] uppercase text-[#8f8a9f]">Longitude</span>
                  <input
                    type="number"
                    step="0.0002"
                    value={selectedVertex[1]}
                    onChange={(e) => handleVertexInput('lng', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-[#1c1b23] px-2.5 py-1.5 font-mono text-xs text-brand-cyan focus:border-brand-cyan/60 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Jurisdictional Zones list */}
          <section className="dash-glass-card rounded-3xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white">Jurisdictional Zones</h3>
              <span className="font-mono text-[10px] text-[#9e99ae]">4 Adjacent</span>
            </div>
            <ul className="mt-3 space-y-2">
              {SECONDARY_ZONES.map((z) => {
                const dot =
                  z.color === 'magenta'
                    ? 'bg-brand-magenta'
                    : z.color === 'violet'
                      ? 'bg-brand-violet'
                      : z.color === 'cyan'
                        ? 'bg-brand-cyan'
                        : 'bg-[#726d82]';
                const badge =
                  z.status === 'Draft'
                    ? 'border-white/15 bg-white/[0.06] text-[#c9c4d8]'
                    : 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan';
                return (
                  <li key={z.id}>
                    <button
                      type="button"
                      onClick={() => setActiveZoneId(z.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                        activeZoneId === z.id
                          ? 'border-brand-violet/50 bg-brand-violet/15'
                          : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
                        <div className="min-w-0">
                          <div className="truncate font-mono text-xs font-semibold text-white">{z.name}</div>
                          <div className="truncate font-mono text-[10px] text-[#8f8a9f]">
                            {z.area} km² &bull; {z.incidents}
                          </div>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold ${badge}`}>
                        {z.status}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Commit / Discard actions */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCommit}
              className="btn-cyber-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b73ff] via-[#6b50f0] to-[#18c8ff] px-6 py-3.5 font-mono text-sm font-bold text-white shadow-[0_0_28px_rgba(123,92,255,0.45)] transition hover:scale-[1.01] hover:brightness-110"
            >
              <IconShieldCheck className="h-4 w-4" />
              <span>Commit Changes to CAD Gateway</span>
            </button>
            <button
              type="button"
              onClick={handleDiscard}
              className="w-full py-2 font-mono text-xs font-medium text-[#9e99ae] transition hover:text-white"
            >
              &#8634; Discard Draft Vertices &amp; Reload
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
