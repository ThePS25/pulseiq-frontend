import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Archive, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants';

export function SavedReportBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass flex flex-col gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
          <Archive className="h-5 w-5" />
        </div>
        <div>
          <p className="font-medium text-white">Saved to your report library</p>
          <p className="mt-0.5 text-sm text-text-muted">
            This scan is stored in your account. Access it anytime from My Reports.
          </p>
        </div>
      </div>
      <Link to={ROUTES.HISTORY}>
        <Button variant="outline" size="sm" className="shrink-0">
          View all reports
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </motion.div>
  );
}
