// Single source of truth for every URL in the app.
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  UNAUTHORIZED: '/unauthorized',

  // Citizen
  CITIZEN_DASHBOARD: '/citizen/dashboard',
  REPORT_HAZARD: '/citizen/report',
  MY_REPORTS: '/citizen/reports',
  REPORT_DETAIL: '/citizen/reports/:id',
  SERVICE_AREA_MAP: '/citizen/map',

  // Admin
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_HAZARDS: '/admin/hazards',
  ADMIN_HAZARD_DETAIL: '/admin/hazards/:id',
  ADMIN_MAP: '/admin/map',
  ADMIN_WORK_ORDERS: '/admin/work-orders',
  ADMIN_CREWS: '/admin/crews',
  ADMIN_BOUNDARY: '/admin/boundary',
  ADMIN_USERS: '/admin/users',

  // Crew
  CREW_TASKS: '/crew/tasks',
  CREW_TASK_DETAIL: '/crew/tasks/:id',
  CREW_COMPLETED: '/crew/completed',

  // Shared
  PROFILE: '/profile',
  NOTIFICATIONS: '/notifications',
};