import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';
import { HoverTooltip } from '@/components/ui/hover-tooltip';

interface ScoreGaugeProps {
  label: string;
  score: number;
  description?: string;
  color?: string;
  delay?: number;
}

function getScoreColor(score: number): string {
  if (score >= 90) return '#06b6d4';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

function ScoreGaugeContent({ label, score, color, delay = 0 }: Omit<ScoreGaugeProps, 'description'>) {
  const [displayScore, setDisplayScore] = useState(0);
  const gaugeColor = color || getScoreColor(score);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (displayScore / 100) * circumference;

  useEffect(() => {
    const timeout = setTimeout(() => {
      const duration = 1500;
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayScore(Math.round(eased * score));
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timeout);
  }, [score, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay / 1000, duration: 0.5 }}
      className="glass group relative flex flex-col items-center rounded-2xl p-6 transition-all hover:bg-white/8 cursor-help"
      style={{ boxShadow: `0 0 30px ${gaugeColor}20` }}
    >
      <div className="relative h-32 w-32">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={gaugeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay: delay / 1000, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 8px ${gaugeColor})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('text-3xl font-bold')} style={{ color: gaugeColor }}>
            {displayScore}
          </span>
          <span className="text-xs text-text-muted">/ 100</span>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-text-muted group-hover:text-white transition-colors">
        {label}
        <Info className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100" />
      </p>
    </motion.div>
  );
}

export function ScoreGauge({ label, score, description, color, delay = 0 }: ScoreGaugeProps) {
  const gauge = <ScoreGaugeContent label={label} score={score} color={color} delay={delay} />;

  if (!description) return gauge;

  return (
    <HoverTooltip description={description} className="w-full">
      {gauge}
    </HoverTooltip>
  );
}
