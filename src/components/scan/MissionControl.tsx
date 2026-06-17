import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { SCAN_STAGES } from '@/constants';
import type { ScanStage } from '@/types';
import { cn } from '@/utils/cn';

interface MissionControlProps {
  currentStage: ScanStage | null;
  progress: number;
}

function getStageIndex(stageId: string): number {
  return SCAN_STAGES.findIndex((s) => s.id === stageId);
}

export function MissionControl({ currentStage, progress }: MissionControlProps) {
  const activeIndex = currentStage ? getStageIndex(currentStage.stage) : -1;

  return (
    <div className="glass rounded-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-mono text-sm font-medium text-accent">MISSION CONTROL</h3>
        <span className="font-mono text-2xl font-bold text-primary">{progress}%</span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          style={{ boxShadow: '0 0 20px rgba(91, 108, 255, 0.5)' }}
        />
      </div>

      <div className="space-y-3">
        {SCAN_STAGES.map((stage, i) => {
          const isComplete = activeIndex > i || currentStage?.stage === 'completed';
          const isActive = activeIndex === i && currentStage?.stage !== 'completed';

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
                isActive && 'bg-primary/10 border border-primary/30',
                isComplete && 'opacity-60',
              )}
            >
              {isComplete ? (
                <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
              ) : isActive ? (
                <Loader2 className="h-5 w-5 text-primary animate-spin shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-white/20 shrink-0" />
              )}
              <span
                className={cn(
                  'text-sm',
                  isActive ? 'text-white font-medium' : 'text-text-muted',
                )}
              >
                {stage.label}
              </span>
              {isActive && (
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="ml-auto font-mono text-xs text-accent"
                >
                  ACTIVE
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
