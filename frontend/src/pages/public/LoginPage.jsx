import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import AuthField from '@/components/auth/AuthField';
import {
  IconArrowForward,
  IconAt,
  IconBadge,
  IconBolt,
  IconCheck,
  IconCheckCircle,
  IconCrew,
  IconFingerprint,
  IconKey,
  IconLock,
  IconRadar,
  IconShield,
  IconSliders,
  IconSpinner,
  IconTower,
  IconUser,
} from '@/components/auth/AuthIcons';

const ROLES = [
  {
    id: 'citizen',
    label: 'Citizen',
    icon: IconUser,
    fieldLabel: 'Citizen ID or Email',
    placeholder: 'e.g. haris.aziz@spot.pk or citizen@spot.pk',
    cta: 'Authenticate Terminal',
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: IconShield,
    fieldLabel: 'CDA / Municipal Work ID',
    placeholder: 'e.g. maaz.ullah@spot.gov.pk',
    cta: 'Access Municipal Control',
  },
  {
    id: 'crew',
    label: 'Repair Crew',
    icon: IconCrew,
    fieldLabel: 'Field Technician Call-Sign / ID',
    placeholder: 'e.g. crew.isb.44@spot.gov.pk',
    cta: 'Initialize Crew Terminal',
  },
];

export default function LoginPage() {
  const [role, setRole] = useState('citizen');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [error, setError] = useState('');

  const activeRole = ROLES.find((r) => r.id === role) ?? ROLES[0];
  const activeIndex = ROLES.findIndex((r) => r.id === role);

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setError('');
    if (status === 'success') setStatus('idle');
  };

  const fillDemo = (type) => {
    setError('');
    setStatus('idle');
    if (type === 'citizen') {
      setRole('citizen');
      setEmail('haris.aziz@spot.pk');
      setPassword('CyberPotholeDetector99!');
    } else if (type === 'crew') {
      setRole('crew');
      setEmail('t.mahmood@cda.gov.pk');
      setPassword('CrewIslamabadH12@Safe');
    } else {
      setRole('admin');
      setEmail('maaz.ullah@spot.gov.pk');
      setPassword('AdminIslamabadH12@Secure');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter your authorized email and passphrase.');
      return;
    }

    setError('');
    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center py-4">
      <div className="relative w-full max-w-[495px]">
        {/* Card-local atmospheric glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-16 -z-10 h-72 w-72 rounded-full bg-brand-magenta/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 -z-10 h-80 w-80 rounded-full bg-brand-cyan/15 blur-[130px]"
        />

        {/* Glass authentication terminal */}
        <section
          aria-labelledby="login-title"
          className="auth-glass-card auth-enter relative overflow-hidden rounded-[2rem] p-6 sm:p-10"
        >
          {/* Subtle top edge highlight */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-violet/60 to-transparent"
          />

          <div className="auth-stagger flex flex-col gap-5">
            {/* Status notch */}
            <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9e99ae]">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF]" />
                </span>
                <span className="text-brand-cyan">TLS 1.3 Secure</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#9c97ab]">
                <IconTower />
                <span>NODE PK-ISB-04</span>
              </div>
            </div>

            {/* Brand identity & heading */}
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-white sm:text-[42px]">
                  SPOT
                </span>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-cyan shadow-[0_0_12px_#18C8FF] motion-reduce:animate-none" />
              </div>

              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b8b3c7]">
                <IconRadar className="h-3.5 w-3.5 text-brand-cyan" />
                <span>Smart Pothole &amp; Obstacle Tracker</span>
              </div>

              <h1 id="login-title" className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                Welcome back
              </h1>
              <p className="mt-1.5 max-w-[360px] text-sm leading-relaxed text-[#a9a4b8]">
                Enter authorized credentials to tap into city-wide spatial telemetry and obstacle streams.
              </p>
            </div>

            {/* Animated role segmented selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-wider text-[#b7b2c6]">
                <span>Access Sector Role</span>
                <span className="text-[10px] font-semibold text-brand-cyan">AUTHA-CLASS</span>
              </div>

              <div
                role="tablist"
                aria-label="Select access role"
                className="relative grid grid-cols-3 rounded-2xl border border-white/[0.06] bg-[#0b0b0f]/90 p-1"
              >
                {/* Sliding active pill indicator */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-gradient-to-r from-[#8b73ff] to-[#6f57f0] shadow-[0_4px_18px_rgba(123,92,255,0.45)] transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(${activeIndex * 100}%)`, left: '0.25rem' }}
                />

                {ROLES.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === role;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleRoleChange(item.id)}
                      className={[
                        'relative z-10 flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-mono text-xs font-semibold transition-colors duration-200',
                        isActive ? 'text-white' : 'text-[#9e99ae] hover:text-white',
                      ].join(' ')}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <AuthField
                id="login-identifier"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                  if (status === 'success') setStatus('idle');
                }}
                label={activeRole.fieldLabel}
                labelIcon={<IconFingerprint className="h-3.5 w-3.5 text-brand-cyan" />}
                rightMeta={
                  <span className="hidden font-mono text-[9px] uppercase tracking-wider text-[#8d889d] sm:inline">
                    PK-NADRA Sync
                  </span>
                }
                leftIcon={<IconAt />}
                placeholder={activeRole.placeholder}
                autoComplete="email"
                required
              />

              <AuthField
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                  if (status === 'success') setStatus('idle');
                }}
                label="Cryptographic Passphrase"
                labelIcon={<IconLock className="h-3.5 w-3.5 text-violet-300" />}
                rightMeta={
                  <span className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f3a8ff]">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" />
                    256-bit AES
                  </span>
                }
                leftIcon={<IconKey />}
                placeholder="Enter your passphrase"
                autoComplete="current-password"
                accent="violet"
                inputClassName="tracking-wide"
                required
              />

              {/* Remember me & forgot password */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <label className="group flex cursor-pointer select-none items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className={[
                      'flex h-4 w-4 items-center justify-center rounded border transition-all',
                      rememberMe
                        ? 'border-brand-violet bg-[#8b73ff] shadow-[0_0_10px_rgba(123,92,255,0.6)]'
                        : 'border-white/15 bg-[#23222b]',
                    ].join(' ')}
                  >
                    <IconCheck
                      className={`h-3 w-3 text-white transition-transform duration-150 ${rememberMe ? 'scale-100' : 'scale-0'}`}
                    />
                  </span>
                  <span className="font-mono text-xs text-[#b7b2c6] transition-colors group-hover:text-white">
                    Keep Session Active
                  </span>
                </label>

                <Link
                  to={ROUTES.FORGOT_PASSWORD}
                  className="font-mono text-xs font-medium text-brand-cyan transition-colors hover:text-[#a8e9ff]"
                >
                  Forgot passphrase?
                </Link>
              </div>

              {error && (
                <div
                  role="alert"
                  className="auth-shake rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
                >
                  {error}
                </div>
              )}

              {/* Primary CTA */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className={[
                  'group btn-cyber-shimmer flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-mono text-sm font-bold tracking-wide transition-all duration-300',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c10]',
                  status === 'success'
                    ? 'bg-gradient-to-r from-emerald-500 to-brand-cyan text-[#04141b] shadow-[0_0_28px_rgba(24,200,255,0.45)]'
                    : 'bg-gradient-to-r from-[#8b73ff] via-[#5d3ee6] to-[#00a6d6] text-white shadow-[0_0_28px_rgba(24,200,255,0.3)] hover:scale-[1.01] hover:brightness-110 active:scale-[0.99]',
                  status === 'loading' ? 'cursor-wait opacity-90' : '',
                ].join(' ')}
              >
                {status === 'loading' && (
                  <>
                    <IconSpinner />
                    <span>Authenticating Hash...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <IconCheckCircle className="h-[18px] w-[18px]" />
                    <span>Access Granted — Session Ready</span>
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <IconBolt />
                    <span>{activeRole.cta}</span>
                    <IconArrowForward className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="auth-slide-down rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 px-3.5 py-2.5 text-xs text-cyan-100">
                  Demo session established for <span className="font-mono font-semibold">{email}</span> as{' '}
                  <span className="font-semibold capitalize">{activeRole.label}</span>.{' '}
                  <Link
                    to={
                      activeRole.id === 'admin'
                        ? ROUTES.ADMIN_DASHBOARD
                        : activeRole.id === 'crew'
                          ? ROUTES.CREW_TASKS
                          : ROUTES.CITIZEN_DASHBOARD
                    }
                    className="font-mono font-semibold text-brand-cyan underline underline-offset-2 hover:text-white"
                  >
                    {activeRole.id === 'admin'
                      ? 'Open Admin Dashboard →'
                      : activeRole.id === 'crew'
                        ? 'Open Crew Tasks →'
                        : 'Open Citizen Dashboard →'}
                  </Link>
                </div>
              )}
            </form>

            {/* SSO divider */}
            <div className="relative flex items-center justify-center py-0.5">
              <div className="h-px w-full bg-white/[0.08]" />
              <span className="absolute bg-[#111015] px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9c97ab]">
                OR TELEMETRY SSO
              </span>
            </div>

            {/* Fast SSO buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => fillDemo('citizen')}
                className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-left transition-all duration-200 hover:border-brand-cyan/35 hover:bg-white/[0.07]"
              >
                <span className="text-brand-cyan transition-transform duration-200 group-hover:scale-110">
                  <IconBadge />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-mono text-xs font-semibold text-white">Pak-ID SSO</span>
                  <span className="truncate text-[10px] text-[#9c97ab]">Citizen Digital Sign</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-left transition-all duration-200 hover:border-brand-magenta/35 hover:bg-white/[0.07]"
              >
                <span className="text-[#f3a8ff] transition-transform duration-200 group-hover:scale-110">
                  <IconShield />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-mono text-xs font-semibold text-white">CDA Portal</span>
                  <span className="truncate text-[10px] text-[#9c97ab]">Municipal Hub</span>
                </span>
              </button>
            </div>

            {/* Quick demo accounts helper */}
            <div className="rounded-xl border border-white/[0.05] bg-white/[0.025] p-3.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="flex items-center gap-1.5 font-semibold text-brand-cyan">
                  <IconSliders />
                  Quick Populate Demo Nodes:
                </span>
                <span className="text-[#8d889d]">Sector H-12 ISB</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fillDemo('citizen')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1c1b23] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#d8d4e5] transition-colors hover:border-brand-cyan/40 hover:bg-[#24232d] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                  Citizen (M. Haris Aziz)
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1c1b23] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#d8d4e5] transition-colors hover:border-brand-magenta/40 hover:bg-[#24232d] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" />
                  Admin (Maaz Ullah - CDA ISB)
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('crew')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-[#1c1b23] px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#d8d4e5] transition-colors hover:border-brand-violet/40 hover:bg-[#24232d] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" />
                  Crew (Tariq Mahmood)
                </button>
              </div>
            </div>

            {/* Footer link to sign up */}
            <p className="text-center text-sm text-[#a9a4b8]">
              Don&rsquo;t have an authenticated node key?{' '}
              <Link
                to={ROUTES.SIGNUP}
                className="font-mono text-xs font-semibold text-brand-cyan underline decoration-brand-cyan/40 underline-offset-4 transition-colors hover:text-[#c7f1ff]"
              >
                Register as Citizen Tracker
              </Link>
            </p>
          </div>
        </section>
      </div>

      {/* Bottom system micro-metadata */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d889d]">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_6px_#18C8FF]" />
          LAT/LON GPS Sync
        </span>
        <span aria-hidden="true">&bull;</span>
        <span>CV Model v4-Nano Ready</span>
        <span aria-hidden="true">&bull;</span>
        <span>Islamabad Metropolitan Grid</span>
      </div>
    </div>
  );
}
