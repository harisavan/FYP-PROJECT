import { useState } from 'react';
import { CREW_TYPES } from '@/data/opsStore';

const field = 'w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 px-3 py-2.5 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20 disabled:opacity-60';
const label = 'mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]';

/**
 * Create or edit a crew account (FR-ADM-08).
 * onSubmit(values) must return { error: { field, message } } when the data is not accepted.
 */
export default function CrewForm({ mode = 'create', initial, onSubmit, onCancel, typeLocked = false }) {
  const [v, setV] = useState({ name: initial?.name ?? '', email: initial?.email ?? '', phone: initial?.phone ?? '', crewName: initial?.crewName ?? '', type: initial?.type ?? 'Repair' });
  const [error, setError] = useState(null);

  const set = (key) => (e) => setV((p) => ({ ...p, [key]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const res = onSubmit(v);
    setError(res?.error ?? null);
  };
  const err = (f) => (error?.field === f ? <p className="mt-1 text-xs text-red-300" role="alert">{error.message}</p> : null);

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2" aria-label={mode === 'create' ? 'Add crew account' : 'Edit crew account'}>
      <div>
        <label htmlFor="cf-name" className={label}>
          Full name
        </label>
        <input id="cf-name" value={v.name} onChange={set('name')} className={field} autoComplete="off" aria-invalid={error?.field === 'name'} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          E-mail
        </label>
        <input id="cf-email" type="email" value={v.email} onChange={set('email')} className={field} autoComplete="off" aria-invalid={error?.field === 'email'} />
        {err('email')}
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>
          Phone (optional)
        </label>
        <input id="cf-phone" value={v.phone} onChange={set('phone')} className={field} autoComplete="off" aria-invalid={error?.field === 'phone'} />
        {err('phone')}
      </div>
      <div>
        <label htmlFor="cf-crew" className={label}>
          Crew name
        </label>
        <input id="cf-crew" value={v.crewName} onChange={set('crewName')} className={field} placeholder="Repair Crew #05" autoComplete="off" aria-invalid={error?.field === 'crewName'} />
        {err('crewName')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-type" className={label}>
          Crew type
        </label>
        <select id="cf-type" value={v.type} onChange={set('type')} disabled={typeLocked} className={field}>
          {CREW_TYPES.map((t) => (
            <option key={t} value={t} className="bg-[#1d1c22]">
              {t} {t === 'Repair' ? '(Pothole and Crack)' : '(Garbage)'}
            </option>
          ))}
        </select>
        {typeLocked && <p className="mt-1 text-xs text-[#8f8a9f]">The type is locked while this crew has open tasks.</p>}
        {err('type')}
      </div>
      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" className="inline-flex items-center rounded-xl bg-hero-cta px-5 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
          {mode === 'create' ? 'Create account' : 'Save changes'}
        </button>
        <button type="button" onClick={onCancel} className="inline-flex items-center rounded-xl border border-white/[0.15] px-5 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.08]">
          Cancel
        </button>
      </div>
    </form>
  );
}