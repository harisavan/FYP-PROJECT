import { CITIZEN_PROFILE } from './citizenMockData';
import { CREW_PROFILE } from './crewMockData';

// ---------------------------------------------------------------- profiles
export const ADMIN_PROFILE = {
  name: 'Hassan Raza',
  id: '#ADM-0001',
  roleLabel: 'Admin',
  relayNode: 'ISB-HQ-01',
  sector: 'Sector H-12, Islamabad',
  email: 'h.raza@cda.gov.pk',
  phone: '+92 300 555 0101',
};

// One normalised profile per role (used by Sidebar, Topbar and ProfilePage)
export const ROLE_PROFILES = {
  citizen: {
    name: CITIZEN_PROFILE.name,
    id: CITIZEN_PROFILE.id,
    roleLabel: 'Citizen',
    relayNode: CITIZEN_PROFILE.relayNode,
    sector: CITIZEN_PROFILE.sector,
    email: 'haris.aziz@example.com',
    phone: '+92 300 000 0000',
  },
  admin: ADMIN_PROFILE,
  crew: {
    name: CREW_PROFILE.name,
    id: CREW_PROFILE.id,
    roleLabel: CREW_PROFILE.roleLabel,
    relayNode: CREW_PROFILE.relayNode,
    sector: CREW_PROFILE.sector,
    email: CREW_PROFILE.email,
    phone: CREW_PROFILE.phone,
  },
};

// ---------------------------------------------------------------- notifications
// group: 'status' | 'assignment' | 'review' | 'system'   (see SRS FR-NTF-02)
export const NOTIFICATIONS_BY_ROLE = {
  citizen: [
    { id: 'c1', group: 'status', kind: 'Scheduled', title: 'Report SPOT-9821 scheduled', body: 'A repair crew has been assigned to your pothole report on Kashmir Highway near NUST Gate 2.', time: '2 hours ago', unread: true, link: '/citizen/reports/SPOT-9821' },
    { id: 'c2', group: 'status', kind: 'Verified', title: 'Report SPOT-9650 verified', body: 'An Admin confirmed your crack report. It is waiting to be scheduled.', time: 'Yesterday, 16:42', unread: true, link: '/citizen/reports/SPOT-9650' },
    { id: 'c3', group: 'status', kind: 'Resolved', title: 'Report SPOT-9744 resolved', body: 'The garbage hazard on Service Road South was cleaned and closed with photo proof.', time: '3 days ago', unread: true, link: '/citizen/reports/SPOT-9744' },
    { id: 'c4', group: 'status', kind: 'Rejected', title: 'Report SPOT-9388 rejected', body: 'Reason from the Admin: the photo did not show a hazard. You can submit a new report.', time: '6 days ago', unread: false, link: '/citizen/reports' },
    { id: 'c5', group: 'system', kind: 'System', title: 'Welcome to SPOT', body: 'Reports are accepted only inside the supported service area. Out-of-range locations are blocked automatically.', time: '2 weeks ago', unread: false },
  ],
  admin: [
    { id: 'a1', group: 'review', kind: 'NeedsReview', title: 'SPOT-9830 needs manual review', body: 'The best AI confidence was 34%, below the 40% review threshold. Please check the photo.', time: '20 min ago', unread: true },
    { id: 'a2', group: 'review', kind: 'AIFailed', title: 'AI analysis failed for SPOT-9827', body: 'The report was saved with AI status Failed. You can retry the analysis from the hazard detail screen.', time: '1 hour ago', unread: true },
    { id: 'a3', group: 'status', kind: 'Resolved', title: 'WO-2025-0968 closed by Repair Crew #04', body: 'Completion proof (3 photos) was uploaded. The hazard SPOT-9758 is now Resolved.', time: '2 hours ago', unread: true },
    { id: 'a4', group: 'review', kind: 'Reported', title: '5 reports are awaiting verification', body: 'New reports from Sector H-12 are in status Reported.', time: '3 hours ago', unread: false },
    { id: 'a5', group: 'system', kind: 'System', title: 'Duplicate reports merged', body: 'SPOT-9821 now has 3 merged reports (same type within 10 m).', time: 'Yesterday', unread: false },
  ],
  crew: [
    { id: 'w1', group: 'assignment', kind: 'Assigned', title: 'New task: WO-2025-0971', body: 'Crack on Link Road near Hostel Block B. Priority Low, due tomorrow 14:00.', time: '30 min ago', unread: true, link: '/crew/tasks/WO-2025-0971' },
    { id: 'w2', group: 'assignment', kind: 'Assigned', title: 'New task: WO-2025-0974', body: 'Alligator cracking on Street 9, Sector H-12/2. Priority Medium, due tomorrow 10:00.', time: 'Yesterday, 17:05', unread: true, link: '/crew/tasks/WO-2025-0974' },
    { id: 'w3', group: 'assignment', kind: 'Reopened', title: 'WO-2025-0958 reopened by Admin', body: 'The completion proof was judged unsatisfactory. A new assignment has been made.', time: 'Yesterday, 09:10', unread: true },
    { id: 'w4', group: 'system', kind: 'System', title: 'Proof reminder', body: 'Remember: a task can only be closed with at least one completion photo.', time: '2 days ago', unread: false },
  ],
};

export const countUnread = (role) => (NOTIFICATIONS_BY_ROLE[role] ?? []).filter((n) => n.unread).length;