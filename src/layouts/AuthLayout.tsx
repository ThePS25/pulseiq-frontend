import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Radar } from 'lucide-react';
import { ParticleBackground } from '@/components/effects/ParticleBackground';
import { APP_NAME, ROUTES } from '@/constants';

interface AuthLayoutProps {
  children?: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4">
      <ParticleBackground />
      <Link to={ROUTES.HOME} className="relative z-10 mb-8 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <Radar className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold">{APP_NAME}</span>
      </Link>
      <motion.div className="relative z-10 w-full flex justify-center">
        {children ?? <Outlet />}
      </motion.div>
    </div>
  );
}
