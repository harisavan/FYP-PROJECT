import { useEffect, useState } from 'react';
import useActiveRole from '@/hooks/useActiveRole';
import { ROLE_PROFILES } from '@/data/sharedMockData';
import { CREW_PROFILE } from '@/data/crewMockData';
import AuthField from '@/components/auth/AuthField';
import { IconAt, IconCheckCircle, IconKey, IconLock, IconUser } from '@/components/auth/AuthIcons';
import { PageHeader, Toggle } from '@/components/shared/SharedUi';

const PREFS = {
  citizen: [
    { key: 'status', label: 'Report status updates', description: 'Verified, rejected, scheduled and resolved.' },
    { key: 'sound', label: 'Alert sound', description: 'Play a sound for new notifications.' },
  ],
  admin: [
    { key: 'review', label: 'Needs-review alerts', description: 'Low-confidence or failed AI results.' },
    { key: 'completed', label: 'Task completion alerts', description: 'When a crew closes a work order.' },
    { key: 'sound', label: 'Alert sound', description: 'Play a sound for new notifications.' },
  ],
  crew: [
    { key: 'assigned', label: 'New task assignments', description: 'When the Admin assigns a task to your crew.' },
    { key: 'reopened', label: 'Reopened tasks', description: 'When the Admin reopens a task you closed.' },
    { key: 'sound', label: 'Alert sound', description: 'Play a sound for new notifications.' },
  ],
};

const ROLE_INFO = {
  citizen: (p) => [['Role', 'Citizen'], ['Service area', p.sector], ['Reports', 'Allowed inside the service area only']],
  admin: () => [['Role', 'Admin'], ['Can', 'Verify reports, create work orders, manage crews, users and boundary'], ['Accounts', 'Creates Admin and crew accounts']],
  crew: () => [['Crew', CREW_PROFILE.crewName], ['Crew type', CREW_PROFILE.crewType], ['Vehicle', CREW_PROFILE.vehicle], ['Shift', CREW_PROFILE.shift], ['Sector', CREW_PROFILE.sector]],
};

const passwordProblem = (pw) => {
  if (pw.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return 'Include both letters and digits.';
  return '';
};

export default function ProfilePage() {
  const role = useActiveRole();
  return <ProfileInner key={role} role={role} />;
}

function ProfileInner({ role }) {
  const profile = ROLE_PROFILES[role];
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [nameError, setNameError] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState({});
  const [pwSaved, setPwSaved] = useState(false);

  const [prefs, setPrefs] = useState(() => Object.fromEntries(PREFS[role].map((p) => [p.key, true])));

  // hide the "saved" banners after a few seconds
  useEffect(() => {
    if (!profileSaved) return undefined;
    const t = setTimeout(() => setProfileSaved(false), 3500);
    return () => clearTimeout(t);
  }, [profileSaved]);
  useEffect(() => {
    if (!pwSaved) return undefined;
    const t = setTimeout(() => setPwSaved(false), 3500);
    return () => clearTimeout(t);
  }, [pwSaved]);

  const saveProfile = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setNameError('Please enter your full name.');
      setProfileSaved(false);
      return;
    }
    setNameError('');
    setProfileSaved(true); // Real app: PUT /api/users/me
  };

  const changePassword = (e) => {
    e.preventDefault();
    const errors = {};
    if (!pw.current) errors.current = 'Enter your current password.';
    const problem = passwordProblem(pw.next);
    if (problem) errors.next = problem;
    if (pw.confirm !== pw.next) errors.confirm = 'The two passwords do not match.';
    setPwErrors(errors);
    if (Object.keys(errors).length === 0) {
      setPw({ current: '', next: '', confirm: '' });
      setPwSaved(true); // Real app: PUT /api/users/me/password
    } else {
      setPwSaved(false);
    }
  };

  const info = ROLE_INFO[role](profile);
  const errText = (m) => (m ? <p className="mt-1 text-xs text-red-300" role="alert">{m}</p> : null);

  return (
    <div className="dash-stagger space-y-6">
      <PageHeader eyebrow={`${profile.roleLabel} account`} title="Profile & Settings" subtitle="Update your name, change your password and choose which notifications you receive." />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Identity card */}
        <aside className="dash-glass-card h-fit rounded-2xl p-6 lg:col-span-1">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d4caff] to-[#8b73ff] text-[#1a0a52] shadow-[0_0_18px_rgba(139,115,255,0.4)]">
              <IconUser className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-white">{profile.name}</p>
              <p className="font-mono text-xs text-[#8f8a9f]">
                {profile.roleLabel} {profile.id}
              </p>
            </div>
          </div>
          <dl className="mt-6 space-y-3">
            {info.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="space-y-6 lg:col-span-2">
          {/* Account details */}
          <form onSubmit={saveProfile} noValidate className="dash-glass-card rounded-2xl p-6" aria-labelledby="acc-title">
            <h2 id="acc-title" className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Account details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <AuthField id="pf-name" label="Full name" leftIcon={<IconUser className="h-4 w-4" />} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                {errText(nameError)}
              </div>
              <AuthField id="pf-phone" label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
              <AuthField id="pf-email" label="E-mail (cannot be changed)" leftIcon={<IconAt className="h-4 w-4" />} value={profile.email} readOnly className="sm:col-span-2" inputClassName="opacity-70" />
            </div>
            <div className="mt-5 flex items-center gap-4">
              <button type="submit" className="inline-flex items-center rounded-xl bg-hero-cta px-5 py-2.5 font-mono text-xs font-semibold text-white btn-hero-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
                Save changes
              </button>
              {profileSaved && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300" role="status">
                  <IconCheckCircle className="h-4 w-4" /> Profile saved
                </span>
              )}
            </div>
          </form>

          {/* Password */}
          <form onSubmit={changePassword} noValidate className="dash-glass-card rounded-2xl p-6" aria-labelledby="pw-title">
            <h2 id="pw-title" className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Change password
            </h2>
            <p className="mb-4 text-xs text-[#8f8a9f]">At least 8 characters, with letters and digits.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <AuthField id="pw-current" type="password" label="Current password" leftIcon={<IconLock className="h-4 w-4" />} value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} autoComplete="current-password" />
                {errText(pwErrors.current)}
              </div>
              <div>
                <AuthField id="pw-new" type="password" label="New password" leftIcon={<IconKey className="h-4 w-4" />} value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} autoComplete="new-password" />
                {errText(pwErrors.next)}
              </div>
              <div>
                <AuthField id="pw-confirm" type="password" label="Confirm new password" leftIcon={<IconKey className="h-4 w-4" />} value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} autoComplete="new-password" />
                {errText(pwErrors.confirm)}
              </div>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <button type="submit" className="inline-flex items-center rounded-xl border border-white/[0.12] bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
                Update password
              </button>
              {pwSaved && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300" role="status">
                  <IconCheckCircle className="h-4 w-4" /> Password updated
                </span>
              )}
            </div>
          </form>

          {/* Notification preferences */}
          <section className="dash-glass-card rounded-2xl p-6" aria-labelledby="pref-title">
            <h2 id="pref-title" className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Notification preferences
            </h2>
            <div className="space-y-5">
              {PREFS[role].map((p) => (
                <Toggle key={p.key} id={`pref-${p.key}`} label={p.label} description={p.description} checked={prefs[p.key]} onChange={(v) => setPrefs({ ...prefs, [p.key]: v })} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}