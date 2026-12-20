import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

/**
 * Shared dashboard layout for Citizen (and later Admin / Crew) portal routes.
 */
export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0b10] text-[#e7e4ef] selection:bg-brand-violet selection:text-white">
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="auth-orb-1 absolute -top-32 left-1/3 h-[520px] w-[620px] rounded-full bg-brand-violet/12 blur-[150px]" />
        <div className="auth-orb-2 absolute -bottom-32 right-0 h-[480px] w-[520px] rounded-full bg-brand-magenta/10 blur-[150px]" />
        <div className="auth-orb-3 absolute right-1/4 top-1/2 h-[380px] w-[380px] rounded-full bg-brand-cyan/[0.06] blur-[140px]" />
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="relative z-10 lg:pl-64">
        <Topbar onOpenMenu={() => setSidebarOpen(true)} />
        <main className="min-h-screen px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <div key={pathname} className="mx-auto w-full max-w-[1380px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
