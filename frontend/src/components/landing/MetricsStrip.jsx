// Facts taken from the SRS (hazard classes, roles, status stages, performance target PR-01).
const METRICS = [
  { value: '3', label: 'Hazard Types', note: 'Pothole · Crack · Garbage', valueClass: 'text-white' },
  { value: '\u2264 5 s', label: 'Photo Analysis Target', note: 'detection + severity', valueClass: 'bg-gradient-to-r from-brand-magenta to-brand-violet bg-clip-text text-transparent' },
  { value: '4', label: 'Status Stages', note: 'Reported to Resolved', valueClass: 'text-brand-cyan' },
  { value: '3 Roles', label: 'Synced Users', note: 'Citizen · Admin · Crew', valueClass: 'text-white' },
];

export default function MetricsStrip() {
  return (
    <section className="relative z-20 border-y border-white/[0.08] bg-[#050508]/80 py-10" aria-label="SPOT at a glance">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-6 text-center md:grid-cols-4 md:divide-x md:divide-white/[0.07] md:px-12">
        {METRICS.map((m) => (
          <div key={m.label} className="pt-4 md:pt-0">
            <div className={`font-mono text-3xl font-extrabold tracking-tight lg:text-4xl ${m.valueClass}`}>{m.value}</div>
            <div className="mt-1 text-xs font-medium uppercase tracking-widest text-gray-400">{m.label}</div>
            <div className="mt-1 text-[11px] text-gray-500">{m.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}