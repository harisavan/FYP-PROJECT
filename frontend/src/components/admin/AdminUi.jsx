import { TYPE_LABEL } from '@/data/adminMockData';

// Hazard workflow status (FR-NTF-01): Reported, Verified, Scheduled, Resolved, Rejected
const STATUS = {
  Reported: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  Verified: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
  Scheduled: 'border-brand-violet/30 bg-brand-violet/10 text-violet-300',
  Resolved: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Rejected: 'border-red-500/30 bg-red-500/10 text-red-300',
};

export function HazardStatusPill({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS[status] ?? STATUS.Reported}`}>
      {status}
    </span>
  );
}

// AI analysis state (FR-AI-07, FR-AI-09). "Completed" shows nothing special.
const AI = {
  NeedsReview: { label: 'Needs review', cls: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  Failed: { label: 'AI failed', cls: 'border-red-500/30 bg-red-500/10 text-red-300' },
};

export function AiStatusPill({ aiStatus }) {
  const s = AI[aiStatus];
  if (!s) return null;
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${s.cls}`}>{s.label}</span>;
}

const TYPE_STYLE = {
  pothole: 'border-brand-violet/30 bg-brand-violet/10 text-violet-300',
  crack: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
  garbage: 'border-brand-magenta/30 bg-brand-magenta/10 text-fuchsia-300',
};

export function TypePill({ type }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${TYPE_STYLE[type] ?? TYPE_STYLE.pothole}`}>
      {TYPE_LABEL[type] ?? type}
    </span>
  );
}

// Hex colours shared by the charts so the legend and the graphics always match
export const SEVERITY_COLOR = { High: '#ef4444', Medium: '#fbbf24', Low: '#34d399' };
export const TYPE_COLOR = { pothole: '#7B5CFF', crack: '#18C8FF', garbage: '#E81CFF' };
export const STATUS_COLOR = { Reported: '#38bdf8', Verified: '#18C8FF', Scheduled: '#7B5CFF', Resolved: '#34d399', Rejected: '#ef4444' };