import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';

const ROLES = [
  {
    name: 'Citizen',
    text: 'Residents of the service area who report hazards and follow them until they are fixed.',
    points: ['Report with photo or video', 'Auto-GPS or manual map pin', 'Track status and notifications'],
    accent: 'text-brand-magenta border-brand-magenta/30 bg-brand-magenta/10',
  },
  {
    name: 'Admin',
    text: 'Municipal staff who verify AI results and dispatch the right crew.',
    points: ['Verify or reject reports', 'Create and assign work orders', 'Manage crews, users and boundary'],
    accent: 'text-brand-violet border-brand-violet/30 bg-brand-violet/10',
  },
  {
    name: 'Crew',
    text: 'Repair and Sanitation teams who carry out the assigned tasks in the field.',
    points: ['See only their own tasks', 'Navigate to the location', 'Upload proof and close the task'],
    accent: 'text-brand-cyan border-brand-cyan/30 bg-brand-cyan/10',
  },
];

export default function RolesSection() {
  return (
    <section id="roles" className="relative scroll-mt-24 border-t border-white/[0.06] py-24" aria-labelledby="roles-title">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 text-center">
          <h2 id="roles-title" className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Built for Three Roles
          </h2>
          <p className="mt-2 text-sm text-gray-400">One platform, three dashboards, one shared status for every hazard.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROLES.map((r) => (
            <article key={r.name} className="glass-card rounded-2xl p-8">
              <span className={`inline-block rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${r.accent}`}>{r.name}</span>
              <p className="mt-4 text-sm leading-relaxed text-gray-300">{r.text}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-400">
                {r.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-400">
          New here?{' '}
          <Link to={ROUTES.SIGNUP} className="font-semibold text-white underline decoration-brand-violet underline-offset-4 hover:text-brand-cyan">
            Create a Citizen account
          </Link>
          . Admin and crew accounts are created by an administrator.
        </p>
      </div>
    </section>
  );
}