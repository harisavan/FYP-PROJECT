import AppRoutes from '@/routes/AppRoutes';

// Later: wrap <AppRoutes /> with <AuthProvider>, <ToastProvider>, <NotificationProvider>
export default function App() {
  return <AppRoutes />;
}