import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';
import { ROUTES } from '@/routes/routePaths';

const NAV_LINKS = [
  { label: 'Features', hash: '#features' },
  { label: 'How It Works', hash: '#how-it-works' },
  { label: 'Roles', hash: '#roles' },
  { label: 'About', hash: '#about' },
];

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12">
        {/* Brand */}
        <Link to={ROUTES.HOME} onClick={close} className="group flex items-center gap-2" aria-label="SPOT home">
          <span className="text-2xl font-bold tracking-tight text-white transition group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-300 group-hover:bg-clip-text group-hover:text-transparent">
            SPOT
          </span>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan shadow-[0_0_8px_#18C8FF] motion-reduce:animate-none" />
        </Link>

        {/* Centre links (desktop) */}
        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-gray-400 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link key={l.hash} to={{ pathname: ROUTES.HOME, hash: l.hash }} className="transition duration-200 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button to={ROUTES.LOGIN} variant="ghost" className="hidden sm:inline-flex">
            Login
          </Button>
          <Button to={ROUTES.SIGNUP} variant="nav">
            Sign Up
          </Button>
          <button
            type="button"
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-300 hover:text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-white/[0.06] bg-black/90 px-6 py-4 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.hash}>
                <Link
                  to={{ pathname: ROUTES.HOME, hash: l.hash }}
                  onClick={close}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-gray-300 hover:bg-white/[0.05] hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={ROUTES.LOGIN}
                onClick={close}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-gray-300 hover:bg-white/[0.05] hover:text-white"
              >
                Login
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}