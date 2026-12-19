import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import AuthField from '@/components/auth/AuthField';
import {
  IconCheckCircle,
  IconCircleEmpty,
  IconClose,
  IconLockReset,
  IconShieldCheck,
  IconShieldLock,
  IconSpinner,
} from '@/components/auth/AuthIcons';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [error, setError] = useState('');

  const checks = useMemo(() => {
    const hasLength = password.length >= 8;
    const hasDigitAndSymbol = /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password);
    const isUnique = password.length >= 4 && password.toLowerCase() !== 'password123!';
    const score = [hasLength, hasDigitAndSymbol, isUnique && password.length >= 8].filter(Boolean).length;

    let label = 'Awaiting Input';
    let labelClass = 'text-[#8f8a9f]';
    if (password.length > 0 && score <= 1) {
      label = 'Weak Security';
      labelClass = 'text-red-300';
    } else if (score === 2) {
      label = 'Moderate Entropy';
      labelClass = 'text-violet-300';
    } else if (score === 3) {
      label = 'Quantum Resilient';
      labelClass = 'text-brand-cyan';
    }

    return { hasLength, hasDigitAndSymbol, isUnique, score, label, labelClass };
  }, [password]);

  const passwordsMatch = confirmPassword.length > 0 && confirmPassword === password;
  const passwordMismatch = confirmPassword.length > 0 && confirmPassword !== password;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!checks.hasLength || !checks.hasDigitAndSymbol) {
      setError('Please meet the password entropy requirements before updating.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  const requirements = [
    { id: 'length', met: checks.hasLength, text: 'At least 8 characters in length' },
    { id: 'symbol', met: checks.hasDigitAndSymbol, text: 'At least 1 digit and 1 symbolic character' },
    { id: 'unique', met: checks.isUnique, text: 'Unique from legacy municipal tokens' },
  ];

  const barColor = (index) => {
    if (password.length === 0 || checks.score < index) return 'bg-white/[0.08]';
    if (checks.score === 1) return 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.7)]';
    if (checks.score === 2) return 'bg-[#8b73ff] shadow-[0_0_8px_rgba(139,115,255,0.7)]';
    return 'bg-brand-cyan shadow-[0_0_8px_#18C8FF]';
  };

  return (
    <div className="relative flex w-full max-w-[500px] flex-col items-center py-4">
      {/* Card-local atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 -z-10 h-56 w-56 rounded-full bg-brand-magenta/20 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-60 w-60 rounded-full bg-brand-cyan/18 blur-[100px]"
      />

      <section
        aria-labelledby="reset-title"
        className="auth-glass-card auth-enter relative w-full overflow-hidden rounded-[2rem] p-7 sm:p-10"
      >
        {/* Top gradient accent bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan"
        />

        <div className="auth-stagger">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.05] px-4 py-1.5 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#bee9ff]">
                Token Verified: SEC-9942-ISB-H12
              </span>
            </div>

            <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-violet-200 shadow-lg">
              <IconLockReset className="h-7 w-7 drop-shadow-[0_0_10px_rgba(202,190,255,0.65)]" />
            </div>

            <h1 id="reset-title" className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Set New Password
            </h1>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#a9a4b8]">
              Create an encrypted, high-entropy key for your municipal telemetry node.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4" noValidate>
            <div className="space-y-2">
              <AuthField
                id="reset-new-password"
                type="password"
                rounded="rounded-full"
                label="New Master Key"
                rightMeta={
                  <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${checks.labelClass}`}>
                    {checks.label}
                  </span>
                }
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                  if (status === 'success') setStatus('idle');
                }}
                placeholder="Enter a strong passphrase"
                autoComplete="new-password"
                accent="violet"
                required
              />

              {/* 3-segment strength bar */}
              <div className="grid h-1.5 w-full grid-cols-3 gap-1 overflow-hidden rounded-full px-1">
                <div className={`h-full rounded-full transition-all duration-300 ${barColor(1)}`} />
                <div className={`h-full rounded-full transition-all duration-300 ${barColor(2)}`} />
                <div className={`h-full rounded-full transition-all duration-300 ${barColor(3)}`} />
              </div>
            </div>

            {/* Entropy safeguards live checklist */}
            <div className="flex flex-col gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9b96ab]">
                Entropy Safeguards
              </div>
              {requirements.map((req) => (
                <div
                  key={req.id}
                  className={[
                    'flex items-center gap-2.5 text-xs transition-colors duration-200',
                    req.met ? 'font-medium text-white' : 'text-[#a9a4b8]',
                  ].join(' ')}
                >
                  {req.met ? (
                    <IconCheckCircle className="h-4 w-4 shrink-0 text-brand-cyan transition-transform duration-200" />
                  ) : (
                    <IconCircleEmpty className="h-4 w-4 shrink-0 text-[#726d82]" />
                  )}
                  <span>{req.text}</span>
                </div>
              ))}
            </div>

            <AuthField
              id="reset-confirm-password"
              type="password"
              rounded="rounded-full"
              label="Confirm Master Key"
              rightMeta={
                passwordsMatch ? (
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    Match Verified
                  </span>
                ) : passwordMismatch ? (
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-red-300">
                    Mismatch
                  </span>
                ) : null
              }
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError('');
                if (status === 'success') setStatus('idle');
              }}
              placeholder="Re-enter your new passphrase"
              autoComplete="new-password"
              accent={passwordsMatch ? 'cyan' : 'violet'}
              required
            />

            {error && (
              <div
                role="alert"
                className="auth-shake rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
              >
                {error}
              </div>
            )}

            {/* Submit & cancel */}
            <div className="mt-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={[
                  'btn-cyber-shimmer flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-sm font-semibold transition-all duration-300',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c10]',
                  status === 'success'
                    ? 'bg-gradient-to-r from-brand-cyan to-emerald-400 text-[#04141b] opacity-90 shadow-[0_0_24px_rgba(24,200,255,0.4)]'
                    : 'bg-gradient-to-r from-[#d4caff] via-[#b39cff] to-[#8b73ff] text-[#1a0a52] shadow-[0_0_24px_rgba(180,156,255,0.3)] hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(202,190,255,0.5)] active:scale-[0.99]',
                  status === 'loading' ? 'cursor-wait opacity-85' : '',
                ].join(' ')}
              >
                {status === 'loading' && (
                  <>
                    <IconSpinner />
                    <span>Updating Encrypted Key...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <IconCheckCircle className="h-[18px] w-[18px]" />
                    <span>Password Updated</span>
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <IconShieldLock className="h-[18px] w-[18px]" />
                    <span>Update Password &amp; Authenticate</span>
                  </>
                )}
              </button>

              <Link
                to={ROUTES.LOGIN}
                className="inline-flex items-center justify-center gap-1 py-1 font-mono text-xs text-[#a9a4b8] transition-colors hover:text-violet-200"
              >
                <IconClose className="h-3.5 w-3.5" />
                <span>Cancel and return to Login</span>
              </Link>
            </div>
          </form>

          {/* Session badge */}
          <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-white/[0.04] bg-white/[0.02] px-3 py-2.5">
            <IconShieldCheck className="h-4 w-4 text-brand-cyan" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">
              256-bit End-to-End Cryptographic Session
            </span>
          </div>
        </div>
      </section>

      {/* Success banner below card (matches prototype) */}
      {status === 'success' && (
        <div
          role="status"
          className="auth-slide-down mt-4 flex w-full items-center gap-3 rounded-2xl border border-brand-cyan/35 bg-[#191c22]/95 p-4 text-brand-cyan shadow-xl"
        >
          <IconCheckCircle className="h-6 w-6 shrink-0" />
          <div className="flex flex-1 flex-col text-left">
            <span className="font-semibold text-white">Password Updated</span>
            <span className="text-xs text-[#b7b2c6]">
              Re-authenticating node signature with telemetry cluster...{' '}
              <Link to={ROUTES.LOGIN} className="font-mono font-semibold text-brand-cyan underline underline-offset-2 hover:text-white">
                Sign In now
              </Link>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
