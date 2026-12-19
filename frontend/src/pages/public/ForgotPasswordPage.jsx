import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import AuthField from '@/components/auth/AuthField';
import {
  IconArrowBack,
  IconAt,
  IconBolt,
  IconCheck,
  IconCheckCircle,
  IconInfo,
  IconKey,
  IconMailCheck,
  IconShieldCheck,
  IconShieldLock,
  IconSpinner,
} from '@/components/auth/AuthIcons';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | sent
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid registered email address.');
      return;
    }

    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('sent');
    }, 1100);
  };

  return (
    <div className="relative flex w-full max-w-[475px] flex-col items-center py-4">
      {/* Card-local bioluminescent halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 -z-10 h-64 w-64 rounded-full bg-brand-magenta/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-64 w-64 rounded-full bg-brand-cyan/18 blur-[110px]"
      />

      <section
        aria-labelledby="forgot-title"
        className="auth-glass-card auth-enter relative flex w-full flex-col items-center overflow-hidden rounded-[2rem] p-7 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-violet/55 to-transparent"
        />

        <div className="auth-stagger flex w-full flex-col items-center">
          {/* Glowing key shield badge */}
          <div className="group relative mb-6">
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan opacity-70 blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#1a1822] shadow-inner">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-magenta/20 via-transparent to-brand-cyan/20" />
              <IconKey className="relative h-7 w-7 text-violet-200 drop-shadow-[0_0_12px_rgba(202,190,255,0.75)] transition-transform duration-300 group-hover:rotate-12" />
            </div>
            <span className="absolute right-0 top-0 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF]" />
            </span>
          </div>

          {/* Heading */}
          <div className="mb-7 w-full text-center">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ffd6fb]">
              <IconShieldLock className="h-3.5 w-3.5 text-[#f3a8ff]" />
              <span>Cryptographic Recovery</span>
            </div>

            <h1 id="forgot-title" className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Reset Your Key
            </h1>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#a9a4b8]">
              Enter your registered email address and we&rsquo;ll dispatch a secure recovery token with a 15-minute expiration.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4" noValidate>
            <AuthField
              id="recovery-email"
              type="email"
              label="Official Email Address"
              rightMeta={
                <span className="font-mono text-[10px] text-brand-cyan/85">spot.gov.pk domain</span>
              }
              leftIcon={<IconAt />}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
                if (status === 'sent') setStatus('idle');
              }}
              placeholder="e.g. maaz.ullah@spot.gov.pk"
              autoComplete="email"
              required
            />

            {/* Decorative Turnstile status badge from prototype */}
            <div className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 shadow-inner">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-cyan/10 text-brand-cyan">
                  <IconShieldCheck className="h-4 w-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-mono text-xs font-medium text-[#e7e4ef]">
                    Cloudflare Turnstile Verified
                  </span>
                  <span className="font-mono text-[10px] tracking-tight text-[#8f8a9f]">
                    Latency: 0.04s &bull; Edge Islamabad-01
                  </span>
                </div>
              </div>
              <IconCheckCircle className="h-5 w-5 text-brand-cyan" />
            </div>

            {error && (
              <div
                role="alert"
                className="auth-shake rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
              >
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="mt-1 flex flex-col gap-2.5">
              <button
                type="submit"
                disabled={status === 'loading'}
                className={[
                  'btn-cyber-shimmer group flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 sm:text-sm',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c10]',
                  status === 'sent'
                    ? 'bg-gradient-to-r from-brand-cyan to-emerald-400 text-[#04141b] shadow-[0_0_24px_rgba(24,200,255,0.4)]'
                    : 'bg-gradient-to-r from-[#8b73ff] via-[#b8a9ff] to-[#00a6d6] text-[#110c2e] shadow-[0_10px_28px_-6px_rgba(123,92,255,0.55)] hover:scale-[1.01] hover:shadow-[0_12px_34px_-6px_rgba(24,200,255,0.55)] active:scale-[0.99]',
                  status === 'loading' ? 'cursor-wait opacity-85' : '',
                ].join(' ')}
              >
                {status === 'loading' && (
                  <>
                    <IconSpinner />
                    <span>Dispatching Encrypted Token...</span>
                  </>
                )}
                {status === 'sent' && (
                  <>
                    <span>Token Dispatched</span>
                    <IconCheck className="h-4 w-4" />
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <span>Send Recovery Link</span>
                    <IconBolt className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <Link
                to={ROUTES.LOGIN}
                className="group flex w-full items-center justify-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-medium text-[#b7b2c6] transition-all duration-200 hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
              >
                <IconArrowBack className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back to Login</span>
              </Link>
            </div>
          </form>

          {/* Animated dispatch success card */}
          {status === 'sent' && (
            <div
              role="status"
              className="auth-slide-down mt-5 flex w-full items-start gap-3 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 p-4 text-left"
            >
              <IconMailCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" />
              <div className="flex-1 text-xs">
                <p className="font-mono font-semibold text-white">Recovery Dispatch Generated</p>
                <p className="mt-1 leading-relaxed text-cyan-100/85">
                  Secure instructions and access cipher routed to{' '}
                  <span className="font-mono font-semibold text-white">{email}</span>.{' '}
                  <Link
                    to={ROUTES.RESET_PASSWORD}
                    className="font-semibold text-brand-cyan underline underline-offset-2 hover:text-white"
                  >
                    Open Reset Password
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* Municipal notice */}
          <div className="mt-6 flex w-full items-start gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3.5 text-left">
            <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-[#f3a8ff]" />
            <p className="text-xs leading-relaxed text-[#a9a4b8]">
              <span className="font-semibold text-[#f3a8ff]">Notice:</span> Municipal Admin &amp; Crew tokens require hardware 2FA approval from Islamabad Central Hub.
            </p>
          </div>

          {/* Security meta footer */}
          <div className="mt-5 flex w-full items-center justify-between px-1 font-mono text-[10px] uppercase tracking-wider text-[#88839a]">
            <span>AES-256 GCM</span>
            <span aria-hidden="true">&bull;</span>
            <span>NODE ISB-PK#402</span>
            <span aria-hidden="true">&bull;</span>
            <span className="text-brand-cyan/80">TLS 1.3 ACTIVE</span>
          </div>
        </div>
      </section>
    </div>
  );
}
