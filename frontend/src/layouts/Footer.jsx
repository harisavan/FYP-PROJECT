import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';

const LINKS = [
  { label: 'Features', hash: '#features' },
  { label: 'How It Works', hash: '#how-it-works' },
  { label: 'Roles', hash: '#roles' },
  { label: 'About', hash: '#about' },
];

export default function Footer() {
  return (
    <footer className="relative z-30 border-t border-white/[0.08] bg-black py-12">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-white">SPOT</span>
          <span className="text-xs text-gray-400">&copy; {new Date().getFullYear()} SPOT. All rights reserved.</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-gray-400" aria-label="Footer">
          {LINKS.map((l) => (
            <Link key={l.hash} to={{ pathname: ROUTES.HOME, hash: l.hash }} className="transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="rounded-full border border-brand-violet/30 bg-brand-violet/10 px-3 py-1 font-mono text-[11px] text-violet-300">
          Final Year Project
        </div>
      </div>
    </footer>
  );
}