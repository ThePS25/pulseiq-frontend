import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { authApi } from '@/services/api';
import { ROUTES } from '@/constants';

export function AuthCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();

  useEffect(() => {
    const token = params.get('token');
    const error = params.get('error');

    if (error) {
      navigate(`${ROUTES.HOME}?error=${error}`);
      return;
    }

    if (token) {
      localStorage.setItem('pulseiq_token', token);
      authApi.me().then(({ data }) => {
        setAuth(data, token);
        navigate(ROUTES.HOME);
      }).catch(() => {
        navigate(ROUTES.HOME);
      });
    } else {
      navigate(ROUTES.HOME);
    }
  }, [params, navigate, setAuth]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="mt-4 text-text-muted">Completing sign in...</p>
      </div>
    </div>
  );
}
