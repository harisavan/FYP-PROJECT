import { Routes, Route, Navigate } from 'react-router-dom';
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
import { ROUTES } from './routePaths';

// Only implemented pages are registered here. Add each new page as it is built.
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
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path={ROUTES.CITIZEN_DASHBOARD} element={<CitizenDashboardPage />} />
        <Route path={ROUTES.REPORT_HAZARD} element={<ReportHazardPage />} />
        <Route path={ROUTES.MY_REPORTS} element={<MyReportsPage />} />
        <Route path={ROUTES.REPORT_DETAIL} element={<ReportDetailPage />} />
        <Route path={ROUTES.SERVICE_AREA_MAP} element={<ServiceAreaMapPage />} />
      </Route>

      {/* Temporary fallback until NotFoundPage is built */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}