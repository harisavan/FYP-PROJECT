// Small UI pieces shared by the Crew pages and the Shared pages.

export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-brand-cyan/[0.07] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
            {eyebrow}
          </div>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm leading-relaxed text-[#a9a4b8]">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

const TONES = {
  violet: 'text-violet-300 border-brand-violet/25 bg-brand-violet/10',
  cyan: 'text-brand-cyan border-brand-cyan/25 bg-brand-cyan/10',
  magenta: 'text-fuchsia-300 border-brand-magenta/25 bg-brand-magenta/10',
  green: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
};

export function StatTile({ label, value, note, tone = 'violet', icon }) {
  return (
    <div className="dash-glass-card rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">{label}</span>
        {icon && <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${TONES[tone] ?? TONES.violet}`}>{icon}</span>}
      </div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight text-white">{value}</div>
      {note && <div className="mt-1 font-mono text-[11px] text-[#8f8a9f]">{note}</div>}
    </div>
  );
}

const SEVERITY = {
  High: 'border-red-500/30 bg-red-500/10 text-red-300',
  Medium: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  Low: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
};

export function SeverityPill({ level }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${SEVERITY[level] ?? SEVERITY.Low}`}>
      {level}
    </span>
  );
}

const STATUS = {
  Assigned: 'border-brand-violet/30 bg-brand-violet/10 text-violet-300',
  InProgress: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
  Completed: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Resolved: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
};
const STATUS_LABEL = { InProgress: 'In Progress' };

export function StatusPill({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS[status] ?? STATUS.Assigned}`}>
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

// Accessible on/off switch. Style comes from React state (not peer-checked).
export function Toggle({ id, checked, onChange, label, description }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label htmlFor={id} className="block cursor-pointer text-sm font-semibold text-white">
          {label}
        </label>
        {description && <p className="mt-0.5 text-xs leading-relaxed text-[#8f8a9f]">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60 ${
          checked ? 'border-brand-violet/60 bg-brand-violet/70' : 'border-white/10 bg-white/[0.06]'
        }`}
      >
        <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );
}