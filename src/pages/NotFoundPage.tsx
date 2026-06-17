import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Radar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants';
import { ParticleBackground } from '@/components/effects/ParticleBackground';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <ParticleBackground />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-lg"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary neon-glow">
          <Radar className="h-8 w-8 text-white" />
        </div>
        <p className="font-mono text-sm text-accent uppercase tracking-widest">Error 404</p>
        <h1 className="mt-3 text-5xl font-extrabold gradient-text sm:text-6xl">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-3 text-text-muted">
          The route you entered doesn&apos;t exist in PulseIQ mission control. Check the URL or head back to a known sector.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button variant="accent" onClick={() => navigate(ROUTES.HOME)}>
            <Home className="h-4 w-4" />
            Go to Home
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-text-muted">
          <Link to={ROUTES.SCAN} className="hover:text-primary transition-colors">New Scan</Link>
          <Link to={ROUTES.HISTORY} className="hover:text-primary transition-colors">My Reports</Link>
          <Link to={ROUTES.PROFILE} className="hover:text-primary transition-colors">Profile</Link>
        </div>
      </motion.div>
    </div>
  );
}
