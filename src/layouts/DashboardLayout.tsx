import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { ParticleBackground } from '@/components/effects/ParticleBackground';
import { AnimatedGrid } from '@/components/effects/AnimatedGrid';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <AnimatedGrid />
      <Navbar />
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
