import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/constants';

interface GuestRouteProps {
  children: React.ReactNode;
}

export function GuestRoute({ children }: GuestRouteProps) {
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
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <>{children}</>;
}
