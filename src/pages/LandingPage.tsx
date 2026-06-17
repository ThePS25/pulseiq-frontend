import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureShowcase } from '@/components/landing/FeatureShowcase';
import { StatsSection } from '@/components/landing/StatsSection';
import { Testimonials } from '@/components/landing/Testimonials';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeatureShowcase />
      <StatsSection />
      <Testimonials />
    </>
  );
}
