import { useSyncExternalStore } from 'react';
import { COMPLETED_TASKS, CREW_TASKS } from './crewMockData';
import { HAZARDS } from './adminMockData';

// Small in-memory store shared by Work Orders, Crew Management and the Hazard Detail screen,
// so a change on one screen shows on the others during the session.
// Real app: replace the actions with API calls (POST /api/workorders, GET/POST/PATCH /api/users ...).

const DAY = 86400000;
export const isoDate = (offsetDays = 0) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);

export const CREW_TYPES = ['Repair', 'Sanitation'];
// Repair crews handle Pothole and Crack, Sanitation crews handle Garbage (FR-ADM-06)
export const crewTypeFor = (type) => (type === 'garbage' ? 'Sanitation' : 'Repair');

const woIdFor = (h) =>
  CREW_TASKS.find((t) => t.hazardId === h.id)?.id ?? COMPLETED_TASKS.find((t) => t.hazardId === h.id)?.id ?? `WO-2025-${String(Number(h.id.slice(-4)) % 1000).padStart(4, '0')}`;

function initialWorkOrders() {
  return HAZARDS.filter((h) => h.status === 'Scheduled' || h.status === 'Resolved').map((h) => {
    const task = CREW_TASKS.find((t) => t.hazardId === h.id);
    const done = h.status === 'Resolved';
    return {
      id: woIdFor(h),
      hazardId: h.id,
      type: h.type,
      severity: h.severity,
      location: h.location,
      sector: h.sector,
      crew: h.crew,
      priority: h.severity,
      status: done ? 'Completed' : task?.status ?? 'Assigned',
      dueDate: done ? isoDate(-Math.max(h.daysAgo - 1, 0)) : isoDate(task?.dueToday ? 0 : 1),
      createdDaysAgo: h.daysAgo,
      createdBy: 'Hassan Raza',
      notes: task?.adminNote ?? '',
    };
  });
}

const initialCrews = () => [
  { id: 'CRW-8849', name: 'Tariq Mahmood', email: 't.mahmood@cda.gov.pk', phone: '+92 300 555 0148', crewName: 'Repair Crew #04', type: 'Repair', active: true },
  { id: 'CRW-8850', name: 'Usman Ali', email: 'u.ali@cda.gov.pk', phone: '+92 300 555 0172', crewName: 'Repair Crew #02', type: 'Repair', active: true },
  { id: 'CRW-8851', name: 'Farooq Ahmed', email: 'f.ahmed@cda.gov.pk', phone: '+92 300 555 0193', crewName: 'Sanitation Squad #01', type: 'Sanitation', active: true },
  { id: 'CRW-8852', name: 'Kamran Shah', email: 'k.shah@cda.gov.pk', phone: '+92 300 555 0124', crewName: 'Sanitation Squad #02', type: 'Sanitation', active: false },
];

let state = { workOrders: initialWorkOrders(), crews: initialCrews() };
let nextCrew = 8853;
let nextWo = 1001;
const listeners = new Set();
const set = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

export const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getState = () => state;
export const useOps = () => useSyncExternalStore(subscribe, getState);

// ---------------------------------------------------------------- selectors
export const isOpen = (w) => w.status !== 'Completed';
export const openTasksOf = (crewName, s = state) => s.workOrders.filter((w) => w.crew === crewName && isOpen(w)).length;
export const doneWeekOf = (crewName, s = state) => s.workOrders.filter((w) => w.crew === crewName && w.status === 'Completed' && w.createdDaysAgo <= 6).length;
/** Active crews that may receive this hazard type (used by the work order forms) */
export const activeCrewsFor = (type) => state.crews.filter((c) => c.active && c.type === crewTypeFor(type)).map((c) => ({ name: c.crewName, lead: c.name, type: c.type }));
/** Verified hazards that still need a work order */
export const readyToAssign = (s = state) => HAZARDS.filter((h) => h.status === 'Verified' && !s.workOrders.some((w) => w.hazardId === h.id && isOpen(w)));

// ---------------------------------------------------------------- work order actions
/** hazard: { id, type, severity, location, sector } */
export function createWorkOrder({ hazard, crewName, priority, dueDate, notes }) {
  const crew = state.crews.find((c) => c.crewName === crewName);
  if (!crew || !crew.active) return { error: 'This crew is not available.' };
  if (crew.type !== crewTypeFor(hazard.type)) return { error: `A ${crewTypeFor(hazard.type)} crew is needed for this hazard type.` };
  if (state.workOrders.some((w) => w.hazardId === hazard.id && isOpen(w))) return { error: 'This hazard already has an open work order.' };

  const workOrder = {
    id: `WO-2025-${nextWo++}`,
    hazardId: hazard.id,
    type: hazard.type,
    severity: hazard.severity,
    location: hazard.location,
    sector: hazard.sector,
    crew: crewName,
    priority,
    status: 'Assigned',
    dueDate,
    createdDaysAgo: 0,
    createdBy: 'Hassan Raza',
    notes: notes ?? '',
  };
  set({ workOrders: [workOrder, ...state.workOrders] });
  return { workOrder };
}

// ---------------------------------------------------------------- crew actions
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCrew(v, selfId) {
  if (v.name.trim().length < 2) return { field: 'name', message: 'Enter the full name.' };
  if (!EMAIL.test(v.email.trim())) return { field: 'email', message: 'Enter a valid e-mail address.' };
  if (state.crews.some((c) => c.id !== selfId && c.email.toLowerCase() === v.email.trim().toLowerCase())) return { field: 'email', message: 'This e-mail address is already used by another account.' };
  if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 7) return { field: 'phone', message: 'Enter a valid phone number or leave it empty.' };
  if (v.crewName.trim().length < 2) return { field: 'crewName', message: 'Enter the crew name.' };
  if (state.crews.some((c) => c.id !== selfId && c.crewName.toLowerCase() === v.crewName.trim().toLowerCase())) return { field: 'crewName', message: 'A crew with this name already exists.' };
  if (!CREW_TYPES.includes(v.type)) return { field: 'type', message: 'Choose a crew type.' };
  return null;
}

const clean = (v) => ({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), crewName: v.crewName.trim(), type: v.type });

export function addCrew(values) {
  const error = validateCrew(values, null);
  if (error) return { error };
  const crew = { id: `CRW-${nextCrew++}`, active: true, ...clean(values) };
  set({ crews: [...state.crews, crew] });
  return { crew };
}

export function updateCrew(id, values) {
  const current = state.crews.find((c) => c.id === id);
  if (!current) return { error: { field: 'name', message: 'Account not found.' } };
  const error = validateCrew(values, id);
  if (error) return { error };
  if (values.type !== current.type && openTasksOf(current.crewName) > 0) return { error: { field: 'type', message: 'The crew type cannot change while the crew has open tasks.' } };
  // keep work orders linked if the crew name changes
  const nextName = values.crewName.trim();
  const workOrders = nextName !== current.crewName ? state.workOrders.map((w) => (w.crew === current.crewName ? { ...w, crew: nextName } : w)) : state.workOrders;
  set({ crews: state.crews.map((c) => (c.id === id ? { ...c, ...clean(values) } : c)), workOrders });
  return { crew: id };
}

export function setCrewActive(id, active) {
  set({ crews: state.crews.map((c) => (c.id === id ? { ...c, active } : c)) });
}