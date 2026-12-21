import { useState } from 'react';
import { Link } from 'react-router-dom';
import useActiveRole from '@/hooks/useActiveRole';
import { NOTIFICATIONS_BY_ROLE } from '@/data/sharedMockData';
import { IconCheckCircle, IconInfo } from '@/components/auth/AuthIcons';
import { IconAlertTriangle, IconBell, IconChevronRight, IconWrench } from '@/components/citizen/CitizenIcons';
import { PageHeader } from '@/components/shared/SharedUi';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'status', label: 'Status updates' },
  { key: 'assignment', label: 'Assignments' },
  { key: 'review', label: 'AI & review' },
  { key: 'system', label: 'System' },
];

const GROUP_STYLE = {
  status: { icon: IconCheckCircle, tone: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' },
  assignment: { icon: IconWrench, tone: 'border-brand-violet/30 bg-brand-violet/10 text-violet-300' },
  review: { icon: IconAlertTriangle, tone: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  system: { icon: IconInfo, tone: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan' },
};

const chip = (active) =>
  `rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
    active ? 'border-brand-violet/50 bg-brand-violet/20 text-white' : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white'
  }`;

// key={role}: the list resets when the portal changes
export default function NotificationsPage() {
  const role = useActiveRole();
  return <NotificationsInner key={role} role={role} />;
}

function NotificationsInner({ role }) {
  const [items, setItems] = useState(() => NOTIFICATIONS_BY_ROLE[role] ?? []);
  const [tab, setTab] = useState('all');

  const unread = items.filter((n) => n.unread).length;
  const visible = items.filter((n) => (tab === 'all' ? true : tab === 'unread' ? n.unread : n.group === tab));
  const markRead = (id) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  const markAll = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow={unread ? `${unread} unread` : 'All caught up'}
        title="Notifications"
        subtitle="Status changes, assignments and alerts for your account appear here as soon as they happen."
        actions={
          <button
            type="button"
            onClick={markAll}
            disabled={unread === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60 disabled:opacity-40"
          >
            <IconCheckCircle className="h-3.5 w-3.5" /> Mark all as read
          </button>
        }
      />

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter notifications">
        {TABS.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)} className={chip(tab === t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      <section className="space-y-3" aria-label="Notification list" aria-live="polite">
        {visible.length === 0 && (
          <div className="dash-glass-card rounded-2xl p-10 text-center">
            <IconBell className="mx-auto h-8 w-8 text-[#8f8a9f]" />
            <p className="mt-3 text-base font-semibold text-white">Nothing here</p>
            <p className="mt-1 text-sm text-[#a9a4b8]">There are no notifications in this view.</p>
          </div>
        )}

        {visible.map((n) => {
          const style = GROUP_STYLE[n.group] ?? GROUP_STYLE.system;
          const Icon = style.icon;
          return (
            <article key={n.id} className={`dash-glass-card flex gap-4 rounded-2xl p-4 sm:p-5 ${n.unread ? 'border-brand-violet/30' : ''}`}>
              <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-white sm:text-base">{n.title}</h2>
                  {n.unread && <span className="rounded-full bg-brand-magenta px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">New</span>}
                  <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#a9a4b8]">{n.kind}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#b7b2c6]">{n.body}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] text-[#8f8a9f]">{n.time}</span>
                  {n.link && (
                    <Link to={n.link} onClick={() => markRead(n.id)} className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-cyan hover:underline">
                      View details <IconChevronRight className="h-3 w-3" />
                    </Link>
                  )}
                  {n.unread && (
                    <button type="button" onClick={() => markRead(n.id)} className="font-mono text-[11px] text-[#b7b2c6] hover:text-white">
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}