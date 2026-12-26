import { Routes, Route } from 'react-router-dom';
import PublicLayout from '@/layouts/PublicLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';

import LandingPage from '@/pages/public/LandingPage';
import LoginPage from '@/pages/public/LoginPage';
import SignUpPage from '@/pages/public/SignUpPage';
import ForgotPasswordPage from '@/pages/public/ForgotPasswordPage';
import ResetPasswordPage from '@/pages/public/ResetPasswordPage';

import CitizenDashboardPage from '@/pages/citizen/CitizenDashboardPage';
import ReportHazardPage from '@/pages/citizen/ReportHazardPage';
import MyReportsPage from '@/pages/citizen/MyReportsPage';
import ReportDetailPage from '@/pages/citizen/ReportDetailPage';
import ServiceAreaMapPage from '@/pages/citizen/ServiceAreaMapPage';

import AssignedTasksPage from '@/pages/crew/AssignedTasksPage';
import TaskDetailPage from '@/pages/crew/TaskDetailPage';
import CompletedTasksPage from '@/pages/crew/CompletedTasksPage';

import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import HazardsListPage from '@/pages/admin/HazardsListPage';

import HazardDetailPage from '@/pages/admin/HazardDetailPage';
import AdminMapViewPage from '@/pages/admin/AdminMapViewPage';

import WorkOrdersPage from '@/pages/admin/WorkOrdersPage';
import CrewManagementPage from '@/pages/admin/CrewManagementPage';
import BoundaryManagementPage from '@/pages/admin/BoundaryManagementPage';
import UserManagementPage from '@/pages/admin/UserManagementPage';

import ProfilePage from '@/pages/shared/ProfilePage';
import NotificationsPage from '@/pages/shared/NotificationsPage';
import NotFoundPage from '@/pages/shared/NotFoundPage';
import UnauthorizedPage from '@/pages/shared/UnauthorizedPage';

import { ROUTES } from './routePaths';

// All 25 planned screens are now registered.
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignUpPage />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
        <Route path={ROUTES.UNAUTHORIZED} element={<UnauthorizedPage />} />
        {/* Any unknown URL */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<DashboardLayout />}>
        {/* Citizen */}
        <Route path={ROUTES.CITIZEN_DASHBOARD} element={<CitizenDashboardPage />} />
        <Route path={ROUTES.REPORT_HAZARD} element={<ReportHazardPage />} />
        <Route path={ROUTES.MY_REPORTS} element={<MyReportsPage />} />
        <Route path={ROUTES.REPORT_DETAIL} element={<ReportDetailPage />} />
        <Route path={ROUTES.SERVICE_AREA_MAP} element={<ServiceAreaMapPage />} />
         {/* Admin */}
        <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboardPage />} />
        <Route path={ROUTES.ADMIN_HAZARDS} element={<HazardsListPage />} />
        <Route path={ROUTES.ADMIN_HAZARD_DETAIL} element={<HazardDetailPage />} />
        <Route path={ROUTES.ADMIN_MAP} element={<AdminMapViewPage />} />
        <Route path={ROUTES.ADMIN_WORK_ORDERS} element={<WorkOrdersPage />} />
        <Route path={ROUTES.ADMIN_CREWS} element={<CrewManagementPage />} />
        <Route path={ROUTES.ADMIN_BOUNDARY} element={<BoundaryManagementPage />} />
        <Route path={ROUTES.ADMIN_USERS} element={<UserManagementPage />} />

        {/* Crew */}
        <Route path={ROUTES.CREW_TASKS} element={<AssignedTasksPage />} />
        <Route path={ROUTES.CREW_TASK_DETAIL} element={<TaskDetailPage />} />
        <Route path={ROUTES.CREW_COMPLETED} element={<CompletedTasksPage />} />

        {/* Shared by every role */}
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.NOTIFICATIONS} element={<NotificationsPage />} />
      </Route>
    </Routes>
  );
}