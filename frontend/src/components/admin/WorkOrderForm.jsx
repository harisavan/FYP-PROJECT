import { useState } from 'react';
import { SEVERITY_LIST, TYPE_LABEL } from '@/data/adminMockData';
import { crewTypeFor, crewsFor } from '@/data/adminDetailData';

const field = 'w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 px-3 py-2.5 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20';
const label = 'mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]';

/**
 * Create a work order for a Verified hazard (FR-ADM-05).
 * Only a crew of the matching type can be chosen: Repair for Pothole and Crack, Sanitation for Garbage (FR-ADM-06).
 */
export default function WorkOrderForm({ hazard, onSubmit }) {
  const crews = crewsFor(hazard.type);
  const today = new Date().toISOString().slice(0, 10);

  const [crew, setCrew] = useState('');
  const [priority, setPriority] = useState(hazard.severity);
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!crew) next.crew = 'Choose a crew.';
    if (!dueDate) next.dueDate = 'Choose a due date.';
    else if (dueDate < today) next.dueDate = 'The due date cannot be in the past.';
    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit({ crew, priority, dueDate, notes: notes.trim() });
  };
  const err = (m) => (m ? <p className="mt-1 text-xs text-red-300" role="alert">{m}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <p className="rounded-xl border border-brand-violet/25 bg-brand-violet/10 px-3 py-2 text-xs leading-relaxed text-violet-200">
        {TYPE_LABEL[hazard.type]} hazards can only be assigned to a <strong>{crewTypeFor(hazard.type)}</strong> crew.
      </p>

      <div>
        <label htmlFor="wo-crew" className={label}>
          Crew
        </label>
        <select id="wo-crew" value={crew} onChange={(e) => setCrew(e.target.value)} className={field} aria-invalid={Boolean(errors.crew)}>
          <option value="" className="bg-[#1d1c22]">
            Select a {crewTypeFor(hazard.type)} crew
          </option>
          {crews.map((c) => (
            <option key={c.name} value={c.name} className="bg-[#1d1c22]">
              {c.name} (lead {c.lead})
            </option>
          ))}
        </select>
        {err(errors.crew)}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="wo-priority" className={label}>
            Priority
          </label>
          <select id="wo-priority" value={priority} onChange={(e) => setPriority(e.target.value)} className={field}>
            {SEVERITY_LIST.map((s) => (
              <option key={s} value={s} className="bg-[#1d1c22]">
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wo-due" className={label}>
            Due date
          </label>
          <input id="wo-due" type="date" min={today} value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={field} aria-invalid={Boolean(errors.dueDate)} />
          {err(errors.dueDate)}
        </div>
      </div>

      <div>
        <label htmlFor="wo-notes" className={label}>
          Notes for the crew (optional)
        </label>
        <textarea id="wo-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={field} placeholder="Site conditions, lane closure, materials" />
      </div>

      <button type="submit" className="inline-flex w-full items-center justify-center rounded-xl bg-hero-cta px-5 py-3 font-mono text-sm font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
        Create work order
      </button>
    </form>
  );
}