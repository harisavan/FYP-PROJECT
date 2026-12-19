import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { IconArrowBack } from '@/components/auth/AuthIcons';

/**
 * Shell for public authentication pages (Login, Sign Up, Forgot / Reset Password).
 * Matches the Stitch cybernetic dark glass prototype with ambient grid & subtle motion.
 */
export default function AuthLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#111015] text-[#e7e4ef] selection:bg-brand-magenta selection:text-white">
      {/* Animated atmospheric background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Top violet glow */}
        <div className="auth-orb-1 absolute -top-[12%] left-1/2 h-[520px] w-[720px] rounded-full bg-brand-violet/20 blur-[140px]" />
        {/* Bottom magenta glow */}
        <div className="auth-orb-2 absolute -bottom-[16%] left-1/2 h-[540px] w-[820px] rounded-full bg-brand-magenta/15 blur-[160px]" />
        {/* Subtle side cyan halo */}
        <div className="auth-orb-3 absolute right-[8%] top-[55%] h-[360px] w-[360px] rounded-full bg-brand-cyan/10 blur-[140px]" />
        {/* Cyber grid */}
        <div className="auth-grid-bg absolute inset-0 opacity-70" />
        {/* Faint travelling scanline */}
        <div className="auth-scanline absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/25 to-transparent" />
      </div>

      {/* Minimalist top header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.04] bg-[#111015]/55 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link
            to={ROUTES.HOME}
            className="group flex items-center gap-2 text-white transition-colors hover:text-violet-200"
            aria-label="SPOT home"
          >
            <span className="text-xl font-bold tracking-tight">SPOT</span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF]" />
            </span>
            <span className="ml-1 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a7a2b6] sm:inline-block">
              Telemetry
            </span>
          </Link>

          <Link
            to={ROUTES.HOME}
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 font-mono text-xs font-medium text-[#c9c4d8] transition-all duration-200 hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
          >
            <IconArrowBack className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Platform</span>
          </Link>
        </div>
      </header>

      {/* Route content — key restarts entrance animation cleanly when switching auth screens */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-12 pt-24 sm:px-6">
        <div key={pathname} className="flex w-full items-center justify-center">
          <Outlet />
        </div>
      </main>

      {/* Minimalist bottom status bar */}
      <footer className="relative z-10 border-t border-white/[0.05] bg-[#0b0b0f]/75 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 font-mono text-[11px] text-[#9f9aaf] sm:flex-row lg:px-12">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_6px_#18C8FF]" />
              <span className="font-medium text-[#e7e4ef]">SPOT Core Network</span>
            </span>
            <span className="opacity-40">/</span>
            <span>v4.1.0 Operational</span>
          </div>
          <p className="text-[#8f8a9f]">
            &copy; {new Date().getFullYear()} Smart Pothole &amp; Obstacle Tracker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
