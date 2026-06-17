import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface HoverTooltipProps {
  description: string;
  children: React.ReactNode;
  className?: string;
  side?: 'top' | 'bottom';
}

export function HoverTooltip({ description, children, className, side = 'top' }: HoverTooltipProps) {
  return (
    <div className={cn('group/tooltip relative', className)}>
      {children}
      <div
        className={cn(
          'pointer-events-none absolute left-1/2 z-50 w-64 -translate-x-1/2 opacity-0 transition-all duration-200 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100',
          side === 'top' ? 'bottom-full mb-3' : 'top-full mt-3',
        )}
        role="tooltip"
      >
        <div className="glass-strong rounded-xl border border-primary/20 p-3 shadow-xl neon-glow">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-accent">
            <Info className="h-3.5 w-3.5" />
            What this means
          </div>
          <p className="text-xs leading-relaxed text-text-muted">{description}</p>
        </div>
        <div
          className={cn(
            'absolute left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-primary/20 bg-bg-surface',
            side === 'top' ? '-bottom-1 border-t-0 border-l-0' : '-top-1 border-b-0 border-r-0',
          )}
        />
      </div>
    </div>
  );
}

interface MetricRowProps {
  label: string;
  value: React.ReactNode;
  description?: string;
}

export function MetricRow({ label, value, description }: MetricRowProps) {
  const row = (
    <div
      className={cn(
        'flex items-start justify-between gap-4 rounded-lg px-3 py-2 text-sm transition-colors',
        description ? 'cursor-help bg-white/3 hover:bg-primary/10 hover:border-primary/20 border border-transparent' : 'bg-white/3',
      )}
    >
      <span className="flex items-center gap-1.5 text-text-muted">
        {label}
        {description && <Info className="h-3 w-3 shrink-0 opacity-40 group-hover/tooltip:opacity-100" />}
      </span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );

  if (!description) return row;

  return <HoverTooltip description={description}>{row}</HoverTooltip>;
}
