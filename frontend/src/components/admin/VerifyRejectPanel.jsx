import { useState } from 'react';
import { IconCheck, IconClose } from '@/components/auth/AuthIcons';
import { SEVERITY_LIST, TYPE_LABEL, TYPE_LIST } from '@/data/adminMockData';

const REASONS = ['The photo does not show a hazard.', 'The photo is out of focus.', 'The location is wrong.', 'Other (write below)'];
const field = 'w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 px-3 py-2.5 text-sm text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20';
const label = 'mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]';

/**
 * Verify or reject a Reported hazard (FR-ADM-04).
 * Verify may correct the type and severity first. Reject needs a reason and a confirmation.
 */
export default function VerifyRejectPanel({ hazard, onVerify, onReject }) {
  const [type, setType] = useState(hazard.type);
  const [severity, setSeverity] = useState(hazard.severity);
  const [preset, setPreset] = useState(REASONS[0]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);

  const reason = preset.startsWith('Other') ? text.trim() : [preset, text.trim()].filter(Boolean).join(' ');

  const startReject = () => {
    if (reason.length < 5) {
      setError('Please give a reason (at least 5 characters).');
      return;
    }
    setError('');
    setConfirming(true);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="vr-type" className={label}>
            Hazard type
          </label>
          <select id="vr-type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
            {TYPE_LIST.map((t) => (
              <option key={t} value={t} className="bg-[#1d1c22]">
                {TYPE_LABEL[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="vr-sev" className={label}>
            Severity
          </label>
          <select id="vr-sev" value={severity} onChange={(e) => setSeverity(e.target.value)} className={field}>
            {SEVERITY_LIST.map((s) => (
              <option key={s} value={s} className="bg-[#1d1c22]">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onVerify({ type, severity })}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-hero-cta px-5 py-3 font-mono text-sm font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
      >
        <IconCheck className="h-4 w-4" /> Verify hazard
      </button>

      <div className="border-t border-white/[0.08] pt-5">
        <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-red-300">Or reject this report</p>
        <label htmlFor="vr-preset" className={label}>
          Reason
        </label>
        <select id="vr-preset" value={preset} onChange={(e) => setPreset(e.target.value)} className={field}>
          {REASONS.map((r) => (
            <option key={r} value={r} className="bg-[#1d1c22]">
              {r}
            </option>
          ))}
        </select>
        <label htmlFor="vr-text" className={`${label} mt-3`}>
          Details {preset.startsWith('Other') ? '(required)' : '(optional)'}
        </label>
        <textarea id="vr-text" rows={2} value={text} onChange={(e) => setText(e.target.value)} className={field} placeholder="The reporter will see this reason" />
        {error && (
          <p className="mt-2 text-xs text-red-300" role="alert">
            {error}
          </p>
        )}

        {!confirming ? (
          <button
            type="button"
            onClick={startReject}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-red-300 hover:bg-red-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400/60"
          >
            <IconClose className="h-4 w-4" /> Reject report
          </button>
        ) : (
          <div className="mt-3 rounded-xl border border-red-500/40 bg-red-500/10 p-3" role="alertdialog" aria-label="Confirm rejection">
            <p className="text-sm font-semibold text-white">Reject this report?</p>
            <p className="mt-1 text-xs text-red-100/80">The reporter will be notified with the reason: {reason}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => onReject(reason)} className="flex-1 rounded-lg bg-red-500 px-3 py-2 font-mono text-xs font-semibold text-white hover:bg-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300">
                Yes, reject
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="flex-1 rounded-lg border border-white/[0.15] px-3 py-2 font-mono text-xs font-semibold text-white hover:bg-white/[0.08]">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}