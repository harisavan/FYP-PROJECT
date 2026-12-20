import { ROUTES } from '@/routes/routePaths';
import { countUnread } from '@/data/sharedMockData';
import { CREW_TASKS } from '@/data/crewMockData';
import { IconBell, IconCameraPlus, IconClipboardCheck, IconDocument, IconGrid, IconMap, IconUserCog, IconWrench } from '@/components/citizen/CitizenIcons';
import { IconCrew, IconTarget } from '@/components/auth/AuthIcons';

export function roleFromPath(pathname = '') {
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/crew')) return 'crew';
  if (pathname.startsWith('/citizen')) return 'citizen';
  return null;
}

export const ROLE_META = {
  citizen: { label: 'Citizen', portal: 'Citizen Portal \u2022 ISB', gps: 'GPS Active \u2022 Sector H-12', status: 'ISB Capital Municipal Geofence Online', statusShort: 'Geofence Online' },
  admin: { label: 'Admin', portal: 'Admin Console \u2022 CDA', gps: 'Command Link \u2022 Sector H-12', status: 'Municipal Command Centre Online', statusShort: 'Command Online' },
  crew: { label: 'Crew', portal: 'Crew Portal \u2022 ISB', gps: 'RTK Lock \u2022 Sector H-12', status: 'Crew Dispatch Link Online', statusShort: 'Dispatch Online' },
};

export function getNavForRole(role) {
  const notif = { label: 'Notifications', to: ROUTES.NOTIFICATIONS, icon: IconBell, badge: String(countUnread(role)) };
  const profile = { label: 'Settings & Profile', to: ROUTES.PROFILE, icon: IconUserCog };

  const nav = {
    citizen: [
      { label: 'Dashboard', to: ROUTES.CITIZEN_DASHBOARD, icon: IconGrid },
      { label: 'Report Hazard', to: ROUTES.REPORT_HAZARD, icon: IconCameraPlus },
      { label: 'My Reports', to: ROUTES.MY_REPORTS, icon: IconDocument },
      { label: 'Service Area Map', to: ROUTES.SERVICE_AREA_MAP, icon: IconMap },
      notif,
      profile,
    ],
    admin: [
      { label: 'Dashboard', to: ROUTES.ADMIN_DASHBOARD, icon: IconGrid },
      { label: 'Hazards', to: ROUTES.ADMIN_HAZARDS, icon: IconDocument },
      { label: 'Map View', to: ROUTES.ADMIN_MAP, icon: IconMap },
      { label: 'Work Orders', to: ROUTES.ADMIN_WORK_ORDERS, icon: IconClipboardCheck },
      { label: 'Crews', to: ROUTES.ADMIN_CREWS, icon: IconCrew },
      { label: 'Boundary', to: ROUTES.ADMIN_BOUNDARY, icon: IconTarget },
      { label: 'Users', to: ROUTES.ADMIN_USERS, icon: IconUserCog },
      notif,
      profile,
    ],
    crew: [
      { label: 'Assigned Tasks', to: ROUTES.CREW_TASKS, icon: IconWrench, badge: String(CREW_TASKS.length) },
      { label: 'Completed Tasks', to: ROUTES.CREW_COMPLETED, icon: IconClipboardCheck },
      notif,
      profile,
    ],
  };

  // hide badges that are zero
  return (nav[role] ?? nav.citizen).map((item) => (item.badge === '0' ? { ...item, badge: undefined } : item));
}