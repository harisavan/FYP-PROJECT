import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { IconArrowBack, IconShieldLock } from '@/components/auth/AuthIcons';

// Shown when a signed-in user opens a page that their role is not allowed to use (FR-AUTH-07)
export default function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <section className="auth-enter auth-glass-card w-full max-w-xl rounded-3xl px-6 py-12 text-center sm:px-12" aria-labelledby="un-title">
      <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300">
        <IconShieldLock className="h-8 w-8" />
      </span>
      <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red-300">Error 403</p>
      <h1 id="un-title" className="mt-2 text-3xl font-extrabold tracking-tight text-white">
        Access denied
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#a9a4b8]">
        Your account role does not have permission to open this page. If you think this is a mistake, contact an administrator.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to={ROUTES.LOGIN} className="inline-flex items-center justify-center rounded-xl bg-hero-cta px-6 py-3 font-mono text-sm font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
          Log in with another account
        </Link>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-6 py-3 font-mono text-sm font-semibold text-[#e7e4ef] hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
        >
          <IconArrowBack className="h-4 w-4" /> Go back
        </button>
      </div>
    </section>
  );
}