import { useState } from 'react';
import { SEVERITY_LIST, TYPE_LABEL } from '@/data/adminMockData';
import { activeCrewsFor, createWorkOrder, crewTypeFor, readyToAssign, useOps } from '@/data/opsStore';

const field = 'w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 px-3 py-2.5 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20 disabled:opacity-60';
const label = 'mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]';

/** New work order for any Verified hazard that does not have one yet (FR-ADM-05, FR-ADM-06) */
export default function NewWorkOrderPanel({ onClose }) {
  const ops = useOps();
  const hazards = readyToAssign(ops);
  const today = new Date().toISOString().slice(0, 10);

  const [hazardId, setHazardId] = useState('');
  const [crewName, setCrewName] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState('');

  const hazard = hazards.find((h) => h.id === hazardId);
  const crews = hazard ? activeCrewsFor(hazard.type) : [];
  const err = (m) => (m ? <p className="mt-1 text-xs text-red-300" role="alert">{m}</p> : null);

  const pickHazard = (id) => {
    setHazardId(id);
    setCrewName('');
    setCreated('');
    const h = hazards.find((x) => x.id === id);
    if (h) setPriority(h.severity);
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!hazard) next.hazard = 'Choose a verified hazard.';
    if (hazard && !crewName) next.crew = 'Choose a crew.';
    if (!dueDate) next.dueDate = 'Choose a due date.';
    else if (dueDate < today) next.dueDate = 'The due date cannot be in the past.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const res = createWorkOrder({ hazard, crewName, priority, dueDate, notes: notes.trim() });
    if (res.error) {
      setErrors({ form: res.error });
      return;
    }
    setCreated(`${res.workOrder.id} was created for #${hazard.id} and assigned to ${crewName}.`);
    setHazardId('');
    setCrewName('');
    setDueDate('');
    setNotes('');
    setErrors({});
  };

  return (
    <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="nwo-title">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="nwo-title" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
          New work order
        </h2>
        <button type="button" onClick={onClose} className="font-mono text-[11px] text-[#b7b2c6] hover:text-white">
          Close
        </button>
      </div>

      {created && (
        <p className="mb-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-100" role="status">
          {created}
        </p>
      )}

      {hazards.length === 0 ? (
        <p className="text-sm text-[#a9a4b8]">No verified hazard is waiting for a work order. Verify a reported hazard first.</p>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          {errors.form && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200 sm:col-span-2" role="alert">
              {errors.form}
            </p>
          )}
          <div className="sm:col-span-2">
            <label htmlFor="nwo-hazard" className={label}>
              Verified hazard
            </label>
            <select id="nwo-hazard" value={hazardId} onChange={(e) => pickHazard(e.target.value)} className={field}>
              <option value="" className="bg-[#1d1c22]">
                Select a hazard
              </option>
              {hazards.map((h) => (
                <option key={h.id} value={h.id} className="bg-[#1d1c22]">
                  #{h.id} - {TYPE_LABEL[h.type]}, {h.severity} - {h.location}
                </option>
              ))}
            </select>
            {err(errors.hazard)}
          </div>

          <div>
            <label htmlFor="nwo-crew" className={label}>
              Crew {hazard ? `(${crewTypeFor(hazard.type)} only)` : ''}
            </label>
            <select id="nwo-crew" value={crewName} onChange={(e) => setCrewName(e.target.value)} disabled={!hazard} className={field}>
              <option value="" className="bg-[#1d1c22]">
                {hazard ? `Select a ${crewTypeFor(hazard.type)} crew` : 'Choose a hazard first'}
              </option>
              {crews.map((c) => (
                <option key={c.name} value={c.name} className="bg-[#1d1c22]">
                  {c.name} (lead {c.lead})
                </option>
              ))}
            </select>
            {hazard && crews.length === 0 && <p className="mt-1 text-xs text-amber-200">No active {crewTypeFor(hazard.type)} crew is available. Activate or add one in Crew Management.</p>}
            {err(errors.crew)}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="nwo-priority" className={label}>
                Priority
              </label>
              <select id="nwo-priority" value={priority} onChange={(e) => setPriority(e.target.value)} className={field}>
                {SEVERITY_LIST.map((s) => (
                  <option key={s} value={s} className="bg-[#1d1c22]">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="nwo-due" className={label}>
                Due date
              </label>
              <input id="nwo-due" type="date" min={today} value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={field} />
              {err(errors.dueDate)}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="nwo-notes" className={label}>
              Notes for the crew (optional)
            </label>
            <textarea id="nwo-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={field} placeholder="Site conditions, lane closure, materials" />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className="inline-flex items-center rounded-xl bg-hero-cta px-5 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
              Create work order
            </button>
          </div>
        </form>
      )}
    </section>
  );
}