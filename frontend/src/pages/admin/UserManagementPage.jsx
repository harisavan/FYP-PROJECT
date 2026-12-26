import { useMemo, useState } from 'react';
import { PageHeader, StatTile } from '@/components/shared/SharedUi';
import {
  IconCheck,
  IconCheckCircle,
  IconClose,
  IconCrew,
  IconKey,
  IconShield,
  IconShieldCheck,
  IconSliders,
  IconUser,
} from '@/components/auth/AuthIcons';
import {
  IconChevronLeft,
  IconChevronRight,
  IconDownload,
  IconPlus,
  IconSearch,
} from '@/components/citizen/CitizenIcons';

const INITIAL_USERS = [
  {
    id: 'ADM-001',
    initials: 'MU',
    avatarBg: 'from-[#d4caff] to-[#8b73ff] text-[#1a0a52]',
    name: 'Maaz Ullah',
    email: 'm.ullah@cda.gov.pk',
    badge: 'SUPERUSER',
    role: 'Admin',
    roleLabel: 'CDA Superuser',
    roleClass: 'border-brand-magenta/35 bg-brand-magenta/15 text-fuchsia-200',
    geofence: 'ISB HQ / All Zones',
    geofenceSub: 'Full Authority Geofence',
    trust: 100,
    trustLabel: '100% Audit SLA',
    activity: 'Active now',
    activitySub: 'Node ISB-HQ-SRV-01 • 48 Ops',
    security: 'YubiKey SEC-9942',
    securitySub: 'Hardware FIDO2 Token',
    status: 'Active',
  },
  {
    id: 'CIT-4092',
    initials: 'HA',
    avatarBg: 'from-[#8fdfff] to-[#18c8ff] text-[#04141b]',
    name: 'M. Haris Aziz',
    email: 'h.aziz@nust.edu.pk',
    badge: 'TOP REPORTER',
    role: 'Citizen',
    roleLabel: 'Citizen Sentinel (L4)',
    roleClass: 'border-brand-cyan/35 bg-brand-cyan/15 text-brand-cyan',
    geofence: 'Sector H-12, Islamabad',
    geofenceSub: 'NUST Sub-Geofence',
    trust: 98.2,
    trustLabel: '98.2% (14/14)',
    activity: 'Reported #SPOT-9821',
    activitySub: '2 hours ago (Pothole)',
    security: 'Turnstile + OTP',
    securitySub: 'SMS OTP Verified',
    status: 'Active',
  },
  {
    id: 'CRW-8849',
    initials: 'TM',
    avatarBg: 'from-[#b8a5ff] to-[#6d4eff] text-white',
    name: 'Tariq Mahmood',
    email: 't.mahmood@cda.gov.pk',
    badge: '',
    role: 'Crew',
    roleLabel: 'Crew Lead (Rapid)',
    roleClass: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
    geofence: 'Sector H-12 & Kashmir Hwy',
    geofenceSub: 'Highway Asphalt Zone',
    trust: 98.4,
    trustLabel: '98.4% SLA (142 done)',
    activity: 'Dispatched: #WO-2025',
    activitySub: 'GPS Ping: 4m ago',
    security: 'CDA-TAB-404',
    securitySub: 'Hardware AES-256',
    status: 'Active',
  },
  {
    id: 'CIT-5120',
    initials: 'SS',
    avatarBg: 'from-slate-300 to-slate-500 text-slate-950',
    name: 'Sohaib Shabbir',
    email: 's.shabbir@mail.com',
    badge: '',
    role: 'Citizen',
    roleLabel: 'Citizen Reporter',
    roleClass: 'border-white/15 bg-white/[0.06] text-[#d6d2e2]',
    geofence: 'Sector G-11, Islamabad',
    geofenceSub: 'Residential Grid 3',
    trust: 94.0,
    trustLabel: '94.0% (6 logged)',
    activity: 'Active Yesterday',
    activitySub: 'Mobile Client v2.4',
    security: 'Pak-ID SSO Synced',
    securitySub: 'NADRA e-KYC Tier 1',
    status: 'Active',
  },
  {
    id: 'ENG-2041',
    initials: 'ZA',
    avatarBg: 'from-fuchsia-300 to-violet-500 text-white',
    name: 'Engr. Zainab Ahmed',
    email: 'z.ahmed@cda.gov.pk',
    badge: '',
    role: 'Admin',
    roleLabel: 'Lead Pavement Eng.',
    roleClass: 'border-brand-violet/35 bg-brand-violet/15 text-violet-200',
    geofence: 'CDA Zone IV (H-Sectors)',
    geofenceSub: 'Civil Infrastructure Div',
    trust: 99.1,
    trustLabel: '99.1% Consensus',
    activity: 'Verified 18 hazards',
    activitySub: 'AI Confidence: 0.98',
    security: 'PK-ENG-X509 Cert',
    securitySub: 'Client SSL Certificate',
    status: 'Active',
  },
  {
    id: 'CIT-7709',
    initials: '!',
    avatarBg: 'from-red-500 to-rose-700 text-white',
    name: 'Flagged Node #CIT-7709',
    email: 'anonymized_77c@proxy.net',
    badge: 'SPAM ALERT',
    role: 'Citizen',
    roleLabel: 'Suspended / Quarantined',
    roleClass: 'border-red-500/40 bg-red-500/15 text-red-300',
    geofence: 'Out-of-Bound Telemetry',
    geofenceSub: 'Spoofed Raw Coordinates',
    trust: 22.0,
    trustLabel: '22.0% (AI Rejected)',
    activity: 'Last attempt: 14m ago',
    activitySub: 'Auto-blocked by Gatekeeper',
    security: 'Geo-restricted (30d)',
    securitySub: 'Device Fingerprint Block',
    status: 'Suspended',
  },
];

const ROLE_TABS = [
  { key: 'all', label: 'All Accounts' },
  { key: 'Citizen', label: 'Citizens & Reporters' },
  { key: 'Admin', label: 'Municipal Admins' },
  { key: 'Crew', label: 'Crew Leads & Operators' },
  { key: 'Suspended', label: 'Suspended / Flagged' },
];

const PERMISSION_ROWS = [
  { name: 'Submit Hazard Report', Citizen: true, Crew: true, Admin: true },
  { name: 'Update Task & Upload Proof', Citizen: false, Crew: true, Admin: true },
  { name: 'Verify / Reject AI Detections', Citizen: false, Crew: false, Admin: true },
  { name: 'Create & Assign Work Orders', Citizen: false, Crew: false, Admin: true },
  { name: 'Edit Geofence Boundary Polygon', Citizen: false, Crew: false, Admin: true },
  { name: 'Provision / Suspend Accounts', Citizen: false, Crew: false, Admin: true },
];

const PAGE_SIZE = 6;

export default function UserManagementPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [statusF, setStatusF] = useState('all');
  const [trustF, setTrustF] = useState('all');
  const [page, setPage] = useState(1);
  const [showMatrix, setShowMatrix] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [notice, setNotice] = useState('');

  // Provision form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Citizen');
  const [newSector, setNewSector] = useState('Sector H-12, Islamabad');
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (tab === 'Suspended' && u.status !== 'Suspended') return false;
      if (tab !== 'all' && tab !== 'Suspended' && u.role !== tab) return false;
      if (statusF !== 'all' && u.status !== statusF) return false;
      if (trustF === 'high' && u.trust < 90) return false;
      if (trustF === 'low' && u.trust >= 90) return false;
      if (q && ![u.name, u.email, u.id, u.geofence, u.roleLabel].some((v) => v.toLowerCase().includes(q))) {
        return false;
      }
      return true;
    });
  }, [users, tab, search, statusF, trustF]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const countTab = (key) => {
    if (key === 'all') return users.length;
    if (key === 'Suspended') return users.filter((u) => u.status === 'Suspended').length;
    return users.filter((u) => u.role === key).length;
  };

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
        setNotice(`${u.name} (${u.id}) is now ${nextStatus}.`);
        const isRestoredFlagged = nextStatus === 'Active' && u.roleLabel.startsWith('Suspended');
        return {
          ...u,
          status: nextStatus,
          ...(isRestoredFlagged
            ? {
                roleLabel: `${u.role} (Probation)`,
                roleClass: 'border-amber-400/35 bg-amber-400/15 text-amber-200',
              }
            : nextStatus === 'Suspended' && u.role === 'Citizen' && u.trust < 50
              ? {
                  roleLabel: 'Suspended / Quarantined',
                  roleClass: 'border-red-500/40 bg-red-500/15 text-red-300',
                }
              : {}),
        };
      })
    );
  };

  const handleProvision = (e) => {
    e.preventDefault();
    if (newName.trim().length < 2) {
      setFormError('Enter the full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())) {
      setFormError('Enter a valid email address.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === newEmail.trim().toLowerCase())) {
      setFormError('An account with this email already exists.');
      return;
    }

    const prefix = newRole === 'Admin' ? 'ADM' : newRole === 'Crew' ? 'CRW' : 'CIT';
    const id = `${prefix}-${Math.floor(1000 + Math.random() * 8999)}`;
    const initials = newName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');

    const record = {
      id,
      initials: initials || 'SP',
      avatarBg:
        newRole === 'Admin'
          ? 'from-fuchsia-300 to-violet-500 text-white'
          : newRole === 'Crew'
            ? 'from-[#b8a5ff] to-[#6d4eff] text-white'
            : 'from-[#8fdfff] to-[#18c8ff] text-[#04141b]',
      name: newName.trim(),
      email: newEmail.trim(),
      badge: 'NEW',
      role: newRole,
      roleLabel: newRole === 'Admin' ? 'Municipal Admin' : newRole === 'Crew' ? 'Field Crew Operator' : 'Citizen Reporter',
      roleClass:
        newRole === 'Admin'
          ? 'border-brand-magenta/35 bg-brand-magenta/15 text-fuchsia-200'
          : newRole === 'Crew'
            ? 'border-violet-400/35 bg-violet-500/15 text-violet-200'
            : 'border-brand-cyan/35 bg-brand-cyan/15 text-brand-cyan',
      geofence: newSector.trim() || 'Sector H-12, Islamabad',
      geofenceSub: 'Assigned Geofence',
      trust: 96.0,
      trustLabel: '96.0% Initial',
      activity: 'Provisioned just now',
      activitySub: 'Awaiting first sign-in',
      security: newRole === 'Admin' ? 'FIDO2 2FA Pending' : 'Email Verified',
      securitySub: 'Zero-Trust Provisioned',
      status: 'Active',
    };

    setUsers((prev) => [record, ...prev]);
    setNotice(`Provisioned ${record.name} (${record.id}) as ${record.role}.`);
    setNewName('');
    setNewEmail('');
    setNewRole('Citizen');
    setFormError('');
    setShowAdd(false);
    setPage(1);
  };

  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Email', 'Role', 'Geofence', 'Trust%', 'Status'];
    const lines = filtered.map((u) => [u.id, `"${u.name}"`, u.email, u.role, `"${u.geofence}"`, u.trust, u.status].join(','));
    const blob = new Blob([[headers.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spot-users-audit.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader
        eyebrow="Identity, Roles & Access Governance // RBAC Protocol v4.1"
        title="Municipal User & Role Management"
        subtitle="Govern civic reporter credentials, municipal engineering personnel, dispatchers, and field crew terminal permissions across Islamabad sectors."
        actions={
          <>
            <button
              type="button"
              onClick={() => setShowMatrix((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-[#e7e4ef] transition hover:border-brand-cyan/40 hover:bg-white/[0.1]"
            >
              <IconSliders className="h-3.5 w-3.5 text-brand-cyan" />
              Role Permission Matrix
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-[#e7e4ef] transition hover:border-violet-400/40 hover:bg-white/[0.1]"
            >
              <IconDownload className="h-3.5 w-3.5 text-violet-300" />
              Export Audit Log (CSV)
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAdd((v) => !v);
                setFormError('');
              }}
              className="btn-cyber-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d444f7] via-[#8b73ff] to-[#18c8ff] px-5 py-2 font-mono text-xs font-bold text-white shadow-[0_0_24px_rgba(139,115,255,0.45)] transition hover:scale-[1.01] hover:brightness-110"
            >
              <IconPlus className="h-3.5 w-3.5" />
              Provision New User
            </button>
          </>
        }
      />

      {/* 4 KPI Stat Tiles */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="User metrics">
        <StatTile
          label="Total Accounts"
          value={users.length}
          note={`Active: ${users.filter((u) => u.status === 'Active').length} • Suspended: ${users.filter((u) => u.status === 'Suspended').length}`}
          tone="violet"
          icon={<IconUser className="h-4 w-4" />}
        />
        <StatTile
          label="Active Today"
          value={users.filter((u) => u.status === 'Active').length}
          note="Verified telemetry sessions"
          tone="cyan"
          icon={<IconShieldCheck className="h-4 w-4" />}
        />
        <StatTile
          label="Admins & Dispatchers"
          value={users.filter((u) => u.role === 'Admin').length}
          note="Hardware 2FA (FIDO2) active"
          tone="magenta"
          icon={<IconShield className="h-4 w-4" />}
        />
        <StatTile
          label="Field Crew Leads"
          value={users.filter((u) => u.role === 'Crew').length}
          note="Encrypted RTK GPS handhelds"
          tone="green"
          icon={<IconCrew className="h-4 w-4" />}
        />
      </section>

      {notice && (
        <div
          role="status"
          className="auth-slide-down flex items-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 font-mono text-xs text-emerald-100"
        >
          <IconCheckCircle className="h-4 w-4 shrink-0 text-emerald-300" />
          <span>{notice}</span>
        </div>
      )}

      {/* Inline Provision New User Panel */}
      {showAdd && (
        <section className="auth-slide-down dash-glass-card rounded-2xl p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-cyan">
              Provision New User / Operator
            </h2>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              aria-label="Close form"
              className="rounded-lg p-1 text-[#9e99ae] hover:bg-white/10 hover:text-white"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleProvision} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#b7b2c6]">Full Name</span>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Ayesha Khan"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121118] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#b7b2c6]">Email Address</span>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="name@spot.gov.pk"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121118] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#b7b2c6]">System Role</span>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121118] px-3.5 py-2.5 font-mono text-xs text-white focus:border-brand-cyan/60 focus:outline-none"
              >
                <option value="Citizen">Citizen</option>
                <option value="Crew">Crew</option>
                <option value="Admin">Admin</option>
              </select>
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#b7b2c6]">Geofence / Sector</span>
              <input
                type="text"
                value={newSector}
                onChange={(e) => setNewSector(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121118] px-3.5 py-2.5 text-sm text-white focus:border-brand-cyan/60 focus:outline-none"
              />
            </label>
            {formError && (
              <p className="col-span-full rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {formError}
              </p>
            )}
            <div className="col-span-full flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-full border border-white/10 px-4 py-2 font-mono text-xs text-[#c9c4d8] hover:bg-white/[0.06]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-hero-cta px-5 py-2 font-mono text-xs font-bold text-white btn-hero-glow"
              >
                Create Account
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Optional Role Permission Matrix Drawer */}
      {showMatrix && (
        <section className="auth-slide-down dash-glass-card overflow-hidden rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
              <IconKey className="h-4 w-4 text-brand-cyan" />
              RBAC Permission Matrix v4.1
            </h2>
            <button
              type="button"
              onClick={() => setShowMatrix(false)}
              aria-label="Close permission matrix"
              className="rounded-lg p-1 text-[#9e99ae] hover:bg-white/10 hover:text-white"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-[#9e99ae]">
                  <th className="py-2 pr-4">Capability</th>
                  <th className="px-4 py-2 text-center">Citizen</th>
                  <th className="px-4 py-2 text-center">Crew</th>
                  <th className="px-4 py-2 text-center">Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {PERMISSION_ROWS.map((p) => (
                  <tr key={p.name}>
                    <td className="py-2.5 pr-4 font-medium text-[#e7e4ef]">{p.name}</td>
                    {['Citizen', 'Crew', 'Admin'].map((role) => (
                      <td key={role} className="px-4 py-2.5 text-center">
                        {p[role] ? (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-cyan/20 text-brand-cyan">
                            <IconCheck className="h-3 w-3" />
                          </span>
                        ) : (
                          <span className="text-[#5e596e]">&mdash;</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Role filter tabs + Search toolbar */}
      <section className="dash-glass-card space-y-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {ROLE_TABS.map((t) => {
            const active = tab === t.key;
            const isDanger = t.key === 'Suspended';
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setTab(t.key);
                  setPage(1);
                }}
                className={[
                  'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition',
                  active
                    ? isDanger
                      ? 'border-red-400/50 bg-red-500/20 text-red-200'
                      : 'border-brand-cyan/45 bg-brand-cyan/15 text-white'
                    : isDanger
                      ? 'border-red-500/20 bg-red-500/[0.06] text-red-300 hover:bg-red-500/15'
                      : 'border-white/[0.08] bg-white/[0.03] text-[#b7b2c6] hover:bg-white/[0.07] hover:text-white',
                ].join(' ')}
              >
                {isDanger && <span className="h-1.5 w-1.5 rounded-full bg-red-400" />}
                <span>{t.label}</span>
                <span className="rounded-full bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-bold">
                  {countTab(t.key)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8a9f]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by Name, Email, ID, or Sector..."
              className="w-full rounded-xl border border-white/[0.08] bg-[#121118] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusF}
            onChange={(e) => {
              setStatusF(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-white/[0.08] bg-[#121118] px-3.5 py-2.5 font-mono text-xs text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none lg:col-span-3"
          >
            <option value="all">Status: All Accounts</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>

          <select
            aria-label="Filter by trust score"
            value={trustF}
            onChange={(e) => {
              setTrustF(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-white/[0.08] bg-[#121118] px-3.5 py-2.5 font-mono text-xs text-[#e7e4ef] focus:border-brand-cyan/60 focus:outline-none lg:col-span-3"
          >
            <option value="all">Trust Score: All</option>
            <option value="high">High (90%+)</option>
            <option value="low">Flagged (&lt; 90%)</option>
          </select>
        </div>
      </section>

      {/* Users Table */}
      <section className="dash-glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9e99ae]">
                <th className="px-4 py-3.5">User Profile &amp; ID</th>
                <th className="px-3 py-3.5">System Role</th>
                <th className="px-3 py-3.5">Geofence / Sector</th>
                <th className="px-3 py-3.5">Trust / Accuracy</th>
                <th className="px-3 py-3.5">Activity &amp; Telemetry</th>
                <th className="px-3 py-3.5">Security &amp; Auth</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#9e99ae]">
                    No accounts match your filters.
                  </td>
                </tr>
              ) : (
                rows.map((u) => {
                  const isSuspended = u.status === 'Suspended';
                  return (
                    <tr
                      key={u.id}
                      className={`transition-colors ${
                        isSuspended ? 'bg-red-500/[0.06] hover:bg-red-500/[0.1]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-mono text-xs font-extrabold ${u.avatarBg}`}>
                            {u.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-bold text-white">{u.name}</span>
                              {u.badge && (
                                <span
                                  className={`rounded px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider ${
                                    u.badge === 'SPAM ALERT'
                                      ? 'bg-red-500/25 text-red-200'
                                      : 'bg-brand-cyan/20 text-brand-cyan'
                                  }`}
                                >
                                  {u.badge}
                                </span>
                              )}
                            </div>
                            <div className="truncate font-mono text-[10px] text-[#8f8a9f]">
                              #{u.id} &bull; {u.email}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4">
                        <span className={`inline-block rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${u.roleClass}`}>
                          {u.roleLabel}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <div className="text-xs font-medium text-white">{u.geofence}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#8f8a9f]">{u.geofenceSub}</div>
                      </td>

                      <td className="px-3 py-4">
                        <div className={`font-mono text-[11px] font-semibold ${u.trust < 50 ? 'text-red-300' : 'text-brand-cyan'}`}>
                          {u.trustLabel}
                        </div>
                        <div className="mt-1.5 h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className={`h-full rounded-full ${u.trust < 50 ? 'bg-red-400' : 'bg-brand-cyan'}`}
                            style={{ width: `${u.trust}%` }}
                          />
                        </div>
                      </td>

                      <td className="px-3 py-4">
                        <div className="font-mono text-xs font-medium text-white">{u.activity}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#8f8a9f]">{u.activitySub}</div>
                      </td>

                      <td className="px-3 py-4">
                        <div className={`font-mono text-xs font-medium ${isSuspended ? 'text-red-300' : 'text-brand-cyan'}`}>
                          {u.security}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#8f8a9f]">{u.securitySub}</div>
                      </td>

                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleStatus(u.id)}
                          className={`inline-flex items-center justify-center rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                            isSuspended
                              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                              : 'border-red-500/35 bg-red-500/10 text-red-300 hover:bg-red-500/20'
                          }`}
                        >
                          {isSuspended ? 'Restore' : 'Suspend'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] bg-white/[0.015] px-4 py-3 sm:flex-row sm:px-5">
          <p className="font-mono text-xs text-[#9e99ae]">
            Showing{' '}
            <span className="font-bold text-white">
              {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)}
            </span>{' '}
            of <span className="font-bold text-white">{filtered.length}</span> accounts &bull; CDA-RBAC Sync Cluster
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9c4d8] hover:text-white disabled:opacity-40"
            >
              <IconChevronLeft className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-[#d4caff]/20 px-3 py-1 font-mono text-xs font-bold text-white">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c9c4d8] hover:text-white disabled:opacity-40"
            >
              <IconChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Active RBAC Security Matrix Card */}
      <section className="dash-glass-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-violet/30 bg-brand-violet/15 text-violet-200">
            <IconKey className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-white">Active RBAC Security Matrix</h2>
              <span className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-2 py-0.5 font-mono text-[9px] font-bold text-brand-cyan">
                V4.1 LIVE
              </span>
            </div>
            <p className="mt-1 max-w-lg text-xs text-[#a9a4b8]">
              Zero-trust role elevation requires 2FA consensus confirmation from at least 2 Superusers for sensitive telemetry operations.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Triage Override', 'Work Order Dispatch', 'Geofence Edit', 'User Ban (Consensus)', 'Raw Telemetry Export'].map((perm) => (
            <span
              key={perm}
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-medium text-[#d6d2e2]"
            >
              <IconCheck className="h-3 w-3 text-brand-cyan" />
              {perm}
            </span>
          ))}
          <button
            type="button"
            onClick={() => setShowMatrix(true)}
            className="inline-flex items-center gap-1 rounded-full border border-brand-violet/40 bg-brand-violet/15 px-3 py-1 font-mono text-[10px] font-semibold text-violet-200 hover:bg-brand-violet/25"
          >
            Configure Matrix &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
