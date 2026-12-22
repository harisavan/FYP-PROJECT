import { BOUNDARY, MAP_BOUNDS } from '@/data/adminDetailData';

// Offline "tactical" map (no map library). Same idea as the citizen Service Area Map.
// Pin colours follow SRS FR-MAP-01: red = High, yellow = Medium, green = Resolved.
// (Low severity is cyan and Rejected is grey; the SRS does not define them.)
export const pinColor = (h) => {
  if (h.status === 'Resolved') return '#34d399';
  if (h.status === 'Rejected') return '#6b7280';
  if (h.severity === 'High') return '#ef4444';
  if (h.severity === 'Medium') return '#fbbf24';
  return '#38bdf8';
};

const W = 800;
const H = 520;
const { latMin, latMax, lngMin, lngMax } = MAP_BOUNDS;
export const project = (lat, lng) => ({ x: ((lng - lngMin) / (lngMax - lngMin)) * W, y: ((latMax - lat) / (latMax - latMin)) * H });

export function MapLegend() {
  const items = [
    ['#ef4444', 'High'],
    ['#fbbf24', 'Medium'],
    ['#34d399', 'Resolved'],
    ['#38bdf8', 'Low'],
    ['#6b7280', 'Rejected'],
  ];
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Map legend">
      {items.map(([c, l]) => (
        <li key={l} className="flex items-center gap-1.5 font-mono text-[11px] text-[#a9a4b8]">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
          {l}
        </li>
      ))}
    </ul>
  );
}

/**
 * pins: [{ id, lat, lng, severity, status, type }]
 * focusId: zoom in on one pin (used on the detail screen)
 */
export default function SchematicMap({ pins, selectedId, onSelect, showBoundary = true, focusId, className = 'h-[460px]', label = 'Hazard map' }) {
  const focus = focusId ? pins.find((p) => p.id === focusId) : null;
  let viewBox = `0 0 ${W} ${H}`;
  if (focus) {
    const f = project(focus.lat, focus.lng);
    viewBox = `${f.x - 190} ${f.y - 120} 380 240`;
  }
  const ring = BOUNDARY.ring.map(([lat, lng]) => project(lat, lng));
  const points = ring.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox={viewBox} className={`w-full bg-[#0e0d13] ${className}`} preserveAspectRatio="xMidYMid slice" role="group" aria-label={label}>
      <defs>
        <pattern id="admGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(202,190,255,0.06)" strokeWidth="1" />
        </pattern>
        <radialGradient id="admGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(123,92,255,0.18)" />
          <stop offset="100%" stopColor="rgba(123,92,255,0)" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#admGrid)" />
      <ellipse cx={W / 2} cy={H / 2} rx="340" ry="210" fill="url(#admGlow)" />

      {/* simple road network */}
      <g fill="none" strokeLinecap="round">
        <path d="M-20 330 C 160 290, 300 340, 430 260 S 690 170, 830 120" stroke="rgba(139,115,255,0.40)" strokeWidth="9" />
        <path d="M300 -20 C 330 120, 380 250, 360 540" stroke="rgba(255,255,255,0.10)" strokeWidth="6" />
        <path d="M-20 140 C 200 170, 420 120, 830 330" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
        <path d="M560 -20 C 540 150, 600 300, 640 540" stroke="rgba(255,255,255,0.07)" strokeWidth="4" />
      </g>

      {showBoundary && (
        <g>
          <polygon points={points} fill="rgba(24,200,255,0.05)" stroke="#18C8FF" strokeWidth="2" strokeDasharray="10 7" />
          <text x={ring[0].x + 14} y={ring[0].y + 24} fill="#18C8FF" fontSize="13" fontFamily="monospace" letterSpacing="1.5">
            SERVICE AREA: {BOUNDARY.name.toUpperCase()}
          </text>
        </g>
      )}

      {pins.map((p) => {
        const { x, y } = project(p.lat, p.lng);
        const c = pinColor(p);
        const sel = p.id === selectedId;
        const interactive = typeof onSelect === 'function';
        return (
          <g
            key={p.id}
            transform={`translate(${x} ${y})`}
            role={interactive ? 'button' : 'img'}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`${p.id}, ${p.type}, ${p.severity} severity, ${p.status}`}
            aria-pressed={interactive ? sel : undefined}
            onClick={interactive ? () => onSelect(p.id) : undefined}
            onKeyDown={interactive ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(p.id)) : undefined}
            className={interactive ? 'cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-white' : undefined}
          >
            <circle r={sel ? 20 : 14} fill={c} fillOpacity="0.16" stroke="transparent" />
            <circle r="7" fill={c} stroke="#0e0d13" strokeWidth="2" />
            {sel && <circle r="13" fill="none" stroke={c} strokeWidth="2" />}
            {(sel || focusId === p.id) && (
              <text y="-24" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="monospace" fontWeight="700">
                #{p.id}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}