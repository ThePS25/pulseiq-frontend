import { createBrowserRouter, Navigate } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { GuestRoute } from '@/routes/GuestRoute';
import { HomeRoute } from '@/routes/HomeRoute';
import { CatchAllRoute } from '@/routes/CatchAllRoute';
import { SignupPage } from '@/pages/SignupPage';
import { AuthCallbackPage } from '@/pages/AuthCallbackPage';
import { ScanPage } from '@/pages/ScanPage';
import { ReportPage } from '@/pages/ReportPage';
import { ReportHistoryPage } from '@/pages/ReportHistoryPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ROUTES } from '@/constants';

export const router = createBrowserRouter([
  { path: ROUTES.HOME, element: <HomeRoute /> },
  { path: ROUTES.AUTH_CALLBACK, element: <AuthCallbackPage /> },
  {
    element: (
      <GuestRoute>
        <AuthLayout />
      </GuestRoute>
    ),
    children: [
      { path: ROUTES.LOGIN, element: <Navigate to={ROUTES.HOME} replace /> },
      { path: ROUTES.SIGNUP, element: <SignupPage /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: ROUTES.SCAN, element: <ScanPage /> },
      { path: `${ROUTES.REPORT}/:id`, element: <ReportPage /> },
      { path: ROUTES.HISTORY, element: <ReportHistoryPage /> },
      { path: ROUTES.PROFILE, element: <ProfilePage /> },
    ],
  },
  { path: '*', element: <CatchAllRoute /> },
]);
