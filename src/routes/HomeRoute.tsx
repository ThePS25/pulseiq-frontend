import { useAuthStore } from '@/store/authStore';
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';

/** `/` — login for guests, marketing landing for authenticated users */
export function HomeRoute() {
  const { token, isLoading } = useAuthStore();
  const isAuthed = !!(token || localStorage.getItem('pulseiq_token'));

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (isAuthed) {
    return (
      <MainLayout>
        <LandingPage />
      </MainLayout>
    );
  }

  return (
    <AuthLayout>
      <LoginPage />
    </AuthLayout>
  );
}
