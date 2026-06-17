import { motion } from 'framer-motion';
import { TAGLINE } from '@/constants';
import { UrlAnalyzer } from './UrlAnalyzer';

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Website Intelligence Platform · 2026
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="max-w-4xl text-center text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
      >
        <span className="gradient-text">{TAGLINE}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-6 max-w-2xl text-center text-lg text-text-muted sm:text-xl"
      >
        Performance, SEO, Accessibility, Security and Technology Intelligence in Seconds
      </motion.p>

      <div className="mt-10 w-full flex justify-center">
        <UrlAnalyzer large />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-text-muted"
      >
        {['No credit card', 'Instant results', 'PDF export'].map((item) => (
          <span key={item} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
