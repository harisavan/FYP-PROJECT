// Dependency-free SVG charts for the Admin dashboard.

/** Donut chart. data = [{ label, value, color }] */
export function DonutChart({ data, centerLabel = 'Total', ariaLabel }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = 52;
  const C = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0 -rotate-90" role="img" aria-label={ariaLabel ?? `${centerLabel}: ${total}`}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
        {total > 0 &&
          data.map((d) => {
            const len = (d.value / total) * C;
            const el = (
              <circle
                key={d.label}
                cx="70"
                cy="70"
                r={R}
                fill="none"
                stroke={d.color}
                strokeWidth="16"
                strokeDasharray={`${Math.max(len - 2, 0)} ${C - Math.max(len - 2, 0)}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        <g transform="rotate(90 70 70)">
          <text x="70" y="68" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800">
            {total}
          </text>
          <text x="70" y="86" textAnchor="middle" fill="#8f8a9f" fontSize="9" letterSpacing="1.5">
            {centerLabel.toUpperCase()}
          </text>
        </g>
      </svg>

      <ul className="w-full space-y-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-[#d6d2e2]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
              {d.label}
            </span>
            <span className="font-mono text-xs text-[#a9a4b8]">
              {d.value} <span className="text-[#6f6b7d]">({total ? Math.round((d.value / total) * 100) : 0}%)</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Stacked bar chart per day. days = [{ label, High, Medium, Low }] */
export function StackedBars({ days, colors, keys = ['Low', 'Medium', 'High'] }) {
  const max = Math.max(1, ...days.map((d) => keys.reduce((s, k) => s + d[k], 0)));
  const W = 560;
  const H = 220;
  const padL = 28;
  const padB = 26;
  const plotH = H - padB - 10;
  const slot = (W - padL) / days.length;
  const barW = Math.min(44, slot * 0.55);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-56 w-full" role="img" aria-label="Reports per day by severity for the last 7 days">
        {[0, 0.5, 1].map((f) => {
          const y = 10 + plotH * (1 - f);
          return (
            <g key={f}>
              <line x1={padL} x2={W} y1={y} y2={y} stroke="rgba(255,255,255,0.07)" />
              <text x={padL - 6} y={y + 3} textAnchor="end" fill="#6f6b7d" fontSize="9">
                {Math.round(max * f)}
              </text>
            </g>
          );
        })}
        {days.map((d, i) => {
          const x = padL + slot * i + (slot - barW) / 2;
          let y = 10 + plotH;
          return (
            <g key={d.label}>
              {keys.map((k) => {
                const h = (d[k] / max) * plotH;
                y -= h;
                return h > 0 ? <rect key={k} x={x} y={y} width={barW} height={h} rx="3" fill={colors[k]} /> : null;
              })}
              <text x={x + barW / 2} y={H - 8} textAnchor="middle" fill="#8f8a9f" fontSize="9.5">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        {[...keys].reverse().map((k) => (
          <li key={k} className="flex items-center gap-2 font-mono text-[11px] text-[#a9a4b8]">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: colors[k] }} />
            {k}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal progress rows. rows = [{ label, value, color }] */
export function BarRows({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-[#d6d2e2]">{r.label}</span>
            <span className="font-mono text-[#a9a4b8]">{r.value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full" style={{ width: `${(r.value / max) * 100}%`, backgroundColor: r.color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}