/**
 * Stylized offline-safe AI telemetry thumbnails (with YOLO detection overlay)
 * matching the Stitch prototype aesthetic without relying on external images.
 */
export default function HazardThumb({ type = 'pothole', badge = 'YOLO', size = 'md' }) {
  const key = type.toLowerCase();
  const dims = size === 'sm' ? 'h-12 w-20' : 'h-16 w-24';

  const palette = {
    pothole: {
      bg: 'from-[#1a1530] via-[#271b3f] to-[#0d1929]',
      box: '#18C8FF',
      shape: 'M18 32 Q36 20 56 26 Q72 30 68 42 Q50 50 28 45 Q14 40 18 32 Z',
      shapeFill: 'rgba(139,115,255,0.45)',
      boxRect: [18, 17, 50, 30],
    },
    crack: {
      bg: 'from-[#1b1a24] via-[#262333] to-[#121922]',
      box: '#cabeff',
      shape: 'M12 36 L28 31 L42 38 L58 23 L78 27',
      isLine: true,
      boxRect: [22, 18, 44, 24],
    },
    'edge break': {
      bg: 'from-[#1a1820] via-[#262030] to-[#16202a]',
      box: '#fbbf24',
      shape: 'M8 40 L26 26 L44 33 L62 22 L84 30 L84 52 L8 52 Z',
      shapeFill: 'rgba(251,191,36,0.28)',
      boxRect: [16, 18, 56, 26],
    },
    garbage: {
      bg: 'from-[#14201f] via-[#1c2f2d] to-[#111924]',
      box: '#34d399',
      shape: 'M24 38 L34 24 L49 28 L61 21 L68 38 L58 46 L28 45 Z',
      shapeFill: 'rgba(52,211,153,0.32)',
      boxRect: [22, 16, 48, 30],
    },
    video: {
      bg: 'from-[#1d1130] via-[#131d36] to-[#261233]',
      box: '#E81CFF',
      shape: 'M10 38 L34 22 L56 26 L82 14',
      isLine: true,
      boxRect: [28, 16, 36, 28],
    },
  };

  const p = palette[key] ?? palette.pothole;
  const [rx, ry, rw, rh] = p.boxRect;

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br ${p.bg} ${dims}`}
    >
      <svg viewBox="0 0 92 56" className="h-full w-full" aria-hidden="true">
        {/* Perspective road grid lines */}
        <path d="M0 44 L92 44M0 32 L92 32M18 0 L34 56M74 0 L58 56" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
        {/* Hazard silhouette */}
        {p.isLine ? (
          <path d={p.shape} fill="none" stroke={p.box} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d={p.shape} fill={p.shapeFill} stroke={p.box} strokeWidth="1.2" />
        )}
        {/* YOLO bounding box */}
        <rect
          x={rx}
          y={ry}
          width={rw}
          height={rh}
          rx="2"
          fill="none"
          stroke={p.box}
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />
        <circle cx={rx + rw / 2} cy={ry + rh / 2} r="2" fill={p.box} />
      </svg>

      <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-brand-cyan backdrop-blur">
        {badge}
      </span>
    </div>
  );
}
