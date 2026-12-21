import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import useActiveRole from '@/hooks/useActiveRole';
import { ROLE_PROFILES, countUnread } from '@/data/sharedMockData';
import { IconUser } from '@/components/auth/AuthIcons';
import { IconBell, IconMenu, IconRouter } from '@/components/citizen/CitizenIcons';
import { ROLE_META } from './roleConfig';

export default function Topbar({ onOpenMenu }) {
  const role = useActiveRole();
  const meta = ROLE_META[role];
  const profile = ROLE_PROFILES[role];
  const unread = countUnread(role);

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-[#0b0b0f]/75 px-4 backdrop-blur-xl sm:px-6 lg:left-64">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#d6d2e2] hover:bg-white/[0.08] hover:text-white lg:hidden"
        >
          <IconMenu className="h-5 w-5" />
        </button>
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-brand-cyan/[0.07] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-cyan">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF] motion-reduce:animate-none" />
          <span className="hidden sm:inline">{meta.status}</span>
          <span className="sm:hidden">{meta.statusShort}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#b7b2c6] md:flex">
          <IconRouter className="h-3.5 w-3.5 text-violet-300" />
          <span>NODE: {profile.relayNode}</span>
        </div>

        <Link
          to={ROUTES.NOTIFICATIONS}
          aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#b7b2c6] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <IconBell className="h-5 w-5" />
          {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-magenta shadow-[0_0_8px_#E81CFF]" />}
        </Link>

        <div className="flex items-center gap-2.5">
          <div className="hidden flex-col text-right sm:flex">
            <span className="font-mono text-xs font-semibold leading-none text-white">{profile.name}</span>
            <span className="mt-1 font-mono text-[10px] text-[#8f8a9f]">
              {profile.roleLabel} {profile.id}
            </span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#d4caff] to-[#8b73ff] text-[#1a0a52] shadow-[0_0_12px_rgba(139,115,255,0.35)]">
            <IconUser className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}