import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import AuthField from '@/components/auth/AuthField';
import {
  IconArrowForward,
  IconArrowUpRight,
  IconAt,
  IconBadge,
  IconCheck,
  IconCheckCircle,
  IconLock,
  IconMapPin,
  IconShield,
  IconShieldCheck,
  IconSpinner,
  IconTarget,
} from '@/components/auth/AuthIcons';

function getStrength(password) {
  if (!password) return { level: 0, percent: 0, label: 'Awaiting Input', tone: 'text-[#8f8a9f]' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;

  if (score <= 1) {
    return { level: 1, percent: 32, label: '32% / LOW ENTROPY', tone: 'text-[#f3a8ff]' };
  }
  if (score <= 2) {
    return { level: 2, percent: 68, label: '68% / MODERATE GRADE', tone: 'text-violet-300' };
  }
  const percent = score === 3 ? 88 : 98;
  return { level: 3, percent, label: `${percent}% / HIGH INTEGRITY`, tone: 'text-brand-cyan' };
}

export default function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [zone, setZone] = useState('Sector H-12, Islamabad');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accepted, setAccepted] = useState(true);
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [error, setError] = useState('');

  const strength = useMemo(() => getStrength(password), [password]);
  const passwordsMatch = confirmPassword.length > 0 && confirmPassword === password;
  const passwordMismatch = confirmPassword.length > 0 && confirmPassword !== password;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError('Please enter your full name and email address.');
      return;
    }
    if (password.length < 8) {
      setError('Passphrase must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passphrases do not match. Please re-enter carefully.');
      return;
    }
    if (!accepted) {
      setError('Please accept the civic reporting terms to continue.');
      return;
    }

    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <div className="relative flex w-full max-w-[530px] flex-col items-center py-4">
      {/* Card-local atmospheric halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[500px] -translate-x-1/2 rounded-full bg-brand-magenta/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-1/2 -z-10 h-80 w-[540px] -translate-x-1/2 rounded-full bg-brand-cyan/10 blur-[140px]"
      />

      <section
        aria-labelledby="signup-title"
        className="auth-glass-card auth-enter relative w-full overflow-hidden rounded-[2rem] p-6 sm:p-10"
      >
        {/* Top subtle edge glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
        />

        <div className="auth-stagger">
          {/* Header */}
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-violet/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF] motion-reduce:animate-none" />
              Citizen Portal Registration
            </div>

            <h1 id="signup-title" className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Create Citizen Account
            </h1>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#a9a4b8]">
              Join thousands of citizens reporting potholes, road cracks, and municipal hazards across Islamabad.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <AuthField
              id="signup-name"
              label="Full Name"
              leftIcon={<IconBadge />}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Sohaib Shabbir"
              autoComplete="name"
              required
            />

            <AuthField
              id="signup-email"
              type="email"
              label="Email Address"
              leftIcon={<IconAt />}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="sohaib.shabbir@domain.pk"
              autoComplete="email"
              required
            />

            <AuthField
              id="signup-zone"
              label="Assigned Municipal Zone"
              rightMeta={
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-brand-cyan">
                  <IconTarget />
                  Geofence Active
                </span>
              }
              leftIcon={<IconMapPin className="h-[18px] w-[18px] text-brand-cyan" />}
              rightSlot={
                <span className="relative flex h-2.5 w-2.5" title="Inside active service area">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF]" />
                </span>
              }
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              placeholder="Sector H-12, Islamabad"
            />

            <div className="space-y-2">
              <AuthField
                id="signup-password"
                type="password"
                label="Master Passphrase"
                leftIcon={<IconLock />}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Min. 10 alphanumeric symbols"
                autoComplete="new-password"
                accent="violet"
                required
              />

              {/* Live 3-segment strength bar */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#a9a4b8]">Cipher Security Grade</span>
                  <span className={`font-bold tracking-wider transition-colors duration-300 ${strength.tone}`}>
                    {strength.label}
                  </span>
                </div>
                <div className="grid h-1.5 w-full grid-cols-3 gap-1.5">
                  <div
                    className={[
                      'rounded-full transition-all duration-300',
                      strength.level >= 1
                        ? 'bg-[#fea9ff] shadow-[0_0_10px_#fea9ff]'
                        : 'bg-white/[0.08]',
                    ].join(' ')}
                  />
                  <div
                    className={[
                      'rounded-full transition-all duration-300',
                      strength.level >= 2
                        ? 'bg-[#cabeff] shadow-[0_0_10px_#cabeff]'
                        : 'bg-white/[0.08]',
                    ].join(' ')}
                  />
                  <div
                    className={[
                      'rounded-full transition-all duration-300',
                      strength.level >= 3
                        ? 'bg-brand-cyan shadow-[0_0_10px_#18C8FF]'
                        : 'bg-white/[0.08]',
                    ].join(' ')}
                  />
                </div>
              </div>
            </div>

            <AuthField
              id="signup-confirm"
              type="password"
              label="Confirm Passphrase"
              leftIcon={<IconShieldCheck />}
              rightMeta={
                passwordsMatch ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    <IconCheckCircle className="h-3.5 w-3.5" />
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
              }}
              placeholder="Repeat credentials"
              autoComplete="new-password"
              accent={passwordsMatch ? 'cyan' : 'violet'}
              required
            />

            {/* Terms checkbox */}
            <label className="group flex cursor-pointer select-none items-start gap-2.5 pt-1 text-left">
              <span className="relative mt-0.5 flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => {
                    setAccepted(e.target.checked);
                    if (error) setError('');
                  }}
                  className="peer sr-only"
                />
                <span
                  className={[
                    'flex h-4 w-4 items-center justify-center rounded border transition-all',
                    accepted
                      ? 'border-violet-300 bg-[#cabeff] shadow-[0_0_8px_rgba(202,190,255,0.6)]'
                      : 'border-white/15 bg-[#23222b]',
                  ].join(' ')}
                >
                  <IconCheck
                    className={`h-3 w-3 text-[#1d0066] transition-transform duration-150 ${accepted ? 'scale-100' : 'scale-0'}`}
                  />
                </span>
              </span>
              <span className="text-xs leading-relaxed text-[#a9a4b8] transition-colors group-hover:text-[#e7e4ef]">
                I agree to verify GPS coordinates and upload authentic road hazard telemetry under civic reporting terms.
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className="auth-shake rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
              >
                {error}
              </div>
            )}

            {/* Submit button */}
            <div className="pt-1.5">
              <button
                type="submit"
                disabled={status === 'loading'}
                className={[
                  'group btn-cyber-shimmer flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-sm font-bold tracking-wide transition-all duration-300',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c10]',
                  status === 'success'
                    ? 'bg-gradient-to-r from-emerald-500 to-brand-cyan text-[#04141b] shadow-[0_0_28px_rgba(24,200,255,0.45)]'
                    : 'bg-gradient-to-r from-[#8b73ff] via-[#5d3ee6] to-[#00a6d6] text-white shadow-[0_0_26px_rgba(24,200,255,0.32)] hover:scale-[1.01] hover:brightness-110 active:scale-[0.99]',
                  status === 'loading' ? 'cursor-wait opacity-90' : '',
                ].join(' ')}
              >
                {status === 'loading' && (
                  <>
                    <IconSpinner />
                    <span>Provisioning Citizen Node...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <IconCheckCircle className="h-[18px] w-[18px]" />
                    <span>Account Registered</span>
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <span>Register as Citizen</span>
                    <IconArrowForward className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>

            {status === 'success' && (
              <div className="auth-slide-down rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-3 text-xs text-cyan-100">
                Citizen profile created for <span className="font-mono font-semibold">{fullName}</span> ({zone}).{' '}
                <Link to={ROUTES.LOGIN} className="font-semibold underline underline-offset-2 hover:text-white">
                  Proceed to Login
                </Link>
              </div>
            )}
          </form>

          {/* Bottom nav footnote */}
          <div className="mt-6 space-y-2 rounded-2xl border border-white/[0.05] bg-white/[0.025] p-4 text-center">
            <p className="text-sm text-[#a9a4b8]">
              Already registered?{' '}
              <Link
                to={ROUTES.LOGIN}
                className="ml-1 inline-flex items-center gap-0.5 font-mono text-xs font-semibold text-brand-cyan transition-colors hover:text-[#c7f1ff] hover:underline"
              >
                <span>Sign In</span>
                <IconArrowUpRight />
              </Link>
            </p>
            <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] leading-snug text-[#8f8a9f]">
              <IconShield className="h-3.5 w-3.5 shrink-0" />
              <span>Admin &amp; Crew accounts are provisioned via Municipal Command. Contact your GIS administrator.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
