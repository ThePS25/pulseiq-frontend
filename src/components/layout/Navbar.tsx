import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, Radar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { APP_NAME, ROUTES } from '@/constants';
import { useAuthStore } from '@/store/authStore';
import { useReportStats } from '@/hooks/useReportStats';

export function Navbar() {
  const { user, logout } = useAuthStore();
  const { data: stats } = useReportStats();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.HOME);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 z-50 w-full border-b border-white/5 bg-bg-deep/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.HOME} className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
            <Radar className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            {APP_NAME}
            <span className="text-primary">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {user && (
            <>
              <Link to={ROUTES.HISTORY} className="flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-white">
                My Reports
                {stats && stats.completed > 0 && (
                  <Badge variant="accent" className="px-1.5 py-0 text-[10px]">
                    {stats.completed}
                  </Badge>
                )}
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to={ROUTES.PROFILE}
                className="hidden items-center gap-2 rounded-full glass px-3 py-1.5 sm:flex"
              >
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="h-7 w-7 rounded-full" />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/30 text-xs font-bold">
                    {user.name.charAt(0)}
                  </div>
                )}
                <span className="text-sm text-text-muted">{user.name}</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.HOME)}>
                Log in
              </Button>
              <Button variant="default" size="sm" onClick={() => navigate(ROUTES.SIGNUP)}>
                Get Started
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}
