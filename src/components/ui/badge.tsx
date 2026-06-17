import { cn } from '@/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'accent' | 'secondary';
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        variant === 'default' && 'bg-primary/20 text-primary border border-primary/30',
        variant === 'accent' && 'bg-accent/20 text-accent border border-accent/30',
        variant === 'secondary' && 'bg-secondary/20 text-secondary border border-secondary/30',
        className,
      )}
    >
      {children}
    </span>
  );
}
