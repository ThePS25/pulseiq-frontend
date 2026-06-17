import { motion } from 'framer-motion';

export function ScanRadar() {
  return (
    <div className="relative mx-auto flex h-48 w-48 items-center justify-center">
      {[1, 2, 3].map((ring) => (
        <motion.div
          key={ring}
          className="absolute rounded-full border border-primary/30"
          style={{ width: ring * 60, height: ring * 60 }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: ring * 0.3 }}
        />
      ))}
      <motion.div
        className="absolute h-full w-full rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, transparent 0deg, rgba(91, 108, 255, 0.4) 60deg, transparent 120deg)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 border border-primary/50 neon-glow">
        <div className="h-3 w-3 rounded-full bg-accent animate-pulse" />
      </div>
    </div>
  );
}
