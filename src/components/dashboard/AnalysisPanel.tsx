import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { MetricRow } from '@/components/ui/hover-tooltip';
import { AlertTriangle } from 'lucide-react';

interface AnalysisItem {
  label: string;
  value?: string | boolean | number;
  description?: string;
}

interface AnalysisPanelProps {
  title: string;
  icon: React.ReactNode;
  description?: string;
  items: AnalysisItem[];
  recommendations: string[];
  delay?: number;
}

export function AnalysisPanel({
  title,
  icon,
  description,
  items,
  recommendations,
  delay = 0,
}: AnalysisPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="h-full">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            {description && <p className="text-xs text-text-muted mt-0.5">{description}</p>}
          </div>
        </div>

        <div className="space-y-2">
          {items.map((item) => (
            <MetricRow
              key={item.label}
              label={item.label}
              description={item.description}
              value={
                typeof item.value === 'boolean'
                  ? item.value
                    ? '✓ Present'
                    : '✗ Missing'
                  : String(item.value ?? '—')
              }
            />
          ))}
        </div>

        {recommendations.length > 0 && (
          <div className="mt-4 border-t border-white/5 pt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-text-muted">Recommendations</p>
            <ul className="space-y-2">
              {recommendations.slice(0, 5).map((rec) => (
                <li key={rec} className="flex items-start gap-2 text-sm text-text-muted">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
