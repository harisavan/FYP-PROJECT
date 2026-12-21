import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import useActiveRole from '@/hooks/useActiveRole';
import { ROLE_PROFILES } from '@/data/sharedMockData';
import { IconClose, IconUser } from '@/components/auth/AuthIcons';
import { IconLogout, IconSatellite } from '@/components/citizen/CitizenIcons';
import { ROLE_META, getNavForRole } from './roleConfig';

// Role-aware sidebar: the menu, portal label and user card change for Citizen, Admin and Crew.
export default function Sidebar({ open = false, onClose }) {
  const role = useActiveRole();
  const meta = ROLE_META[role];
  const profile = ROLE_PROFILES[role];
  const nav = getNavForRole(role);

  return (
    <>
      {/* Mobile backdrop */}
      {open && <div aria-hidden="true" onClick={onClose} className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden" />}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-white/[0.06] bg-[#0b0b0f]/95 p-4 backdrop-blur-2xl',
          'transition-transform duration-300 ease-out lg:translate-x-0',
          open ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex items-start justify-between px-1 pt-1">
            <div>
              <Link to={ROUTES.HOME} className="group flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white transition group-hover:text-violet-200">SPOT</span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-cyan shadow-[0_0_10px_#18C8FF] motion-reduce:animate-none" />
              </Link>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                {meta.portal}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#b7b2c6] hover:text-white lg:hidden"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1" aria-label={`${meta.label} navigation`}>
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'group flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-mono text-xs font-medium transition-all duration-200',
                      isActive
                        ? 'border border-white/[0.08] bg-gradient-to-r from-[#2c273d] via-[#1f1c29] to-[#17161e] text-white shadow-[0_4px_18px_-4px_rgba(123,92,255,0.28)]'
                        : 'border border-transparent text-[#a9a4b8] hover:bg-white/[0.04] hover:text-white',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={[
                          'h-[18px] w-[18px] shrink-0 transition-colors',
                          isActive ? 'text-brand-cyan drop-shadow-[0_0_8px_rgba(24,200,255,0.65)]' : 'text-[#8d889d] group-hover:text-violet-200',
                        ].join(' ')}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-magenta px-1.5 font-mono text-[10px] font-bold text-white shadow-[0_0_10px_rgba(232,28,255,0.5)]">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom GPS & profile card */}
        <div className="flex flex-col gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-2 rounded-full border border-brand-cyan/20 bg-brand-cyan/[0.06] px-3 py-1.5 font-mono text-[10px] font-medium text-brand-cyan">
            <IconSatellite className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{meta.gps}</span>
          </div>
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d4caff] to-[#8b73ff] text-[#1a0a52] shadow-[0_0_12px_rgba(139,115,255,0.4)]">
                <IconUser className="h-4 w-4" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-mono text-xs font-semibold text-white">{profile.name}</span>
                <span className="font-mono text-[10px] text-[#8f8a9f]">{profile.id}</span>
              </div>
            </div>
            <Link
              to={ROUTES.LOGIN}
              title="Log out"
              aria-label="Log out"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#9c97ab] transition-colors hover:bg-red-500/10 hover:text-red-300"
            >
              <IconLogout className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}