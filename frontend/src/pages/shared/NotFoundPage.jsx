import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { IconArrowBack } from '@/components/auth/AuthIcons';

// Shown for any unknown URL (rendered inside AuthLayout)
export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="auth-enter auth-glass-card w-full max-w-xl rounded-3xl px-6 py-12 text-center sm:px-12" aria-labelledby="nf-title">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-cyan">Error 404</p>
      <h1 className="mt-3 bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan bg-clip-text text-8xl font-extrabold leading-none tracking-tight text-transparent sm:text-9xl" aria-hidden="true">
        404
      </h1>
      <h2 id="nf-title" className="mt-4 text-2xl font-bold tracking-tight text-white">
        Page not found
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#a9a4b8]">
        The page you are looking for does not exist or may have been moved. Check the address, or go back to a page that works.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to={ROUTES.HOME} className="inline-flex items-center justify-center rounded-xl bg-hero-cta px-6 py-3 font-mono text-sm font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
          Go to Home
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