import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Search, Trash2, ExternalLink, Calendar, Archive } from 'lucide-react';
import { reportApi } from '@/services/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ROUTES } from '@/constants';
import { extractDomain } from '@/utils/url';
import { useReportStats } from '@/hooks/useReportStats';

export function ReportHistoryPage() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'date' | 'score'>('date');
  const [scoreCategory, setScoreCategory] = useState('performance');
  const queryClient = useQueryClient();
  const { data: stats } = useReportStats();

  const { data, isLoading } = useQuery({
    queryKey: ['reports', search, sort, scoreCategory],
    queryFn: () =>
      reportApi
        .list({ search: search || undefined, sort, order: 'desc', scoreCategory: sort === 'score' ? scoreCategory : undefined })
        .then((r) => r.data),
  });

  const reports = data?.reports ?? [];
  const total = data?.total ?? 0;

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this report from your library?')) return;
    await reportApi.delete(id);
    queryClient.invalidateQueries({ queryKey: ['reports'] });
    queryClient.invalidateQueries({ queryKey: ['report-stats'] });
  };

  const avgScore = (scores: { performance: number; seo: number; accessibility: number; security: number; bestPractices: number }) =>
    Math.round((scores.performance + scores.seo + scores.accessibility + scores.security + scores.bestPractices) / 5);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <Archive className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Reports</h1>
            <p className="mt-1 text-text-muted">
              {stats
                ? `${stats.completed} saved report${stats.completed === 1 ? '' : 's'} in your account`
                : 'All completed scans are automatically saved to your account'}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="Search by URL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as 'date' | 'score')}
          className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white"
        >
          <option value="date">Sort by Date</option>
          <option value="score">Sort by Score</option>
        </select>
        {sort === 'score' && (
          <select
            value={scoreCategory}
            onChange={(e) => setScoreCategory(e.target.value)}
            className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white"
          >
            <option value="performance">Performance</option>
            <option value="seo">SEO</option>
            <option value="accessibility">Accessibility</option>
            <option value="security">Security</option>
          </select>
        )}
      </div>

      {!isLoading && total > 0 && (
        <p className="mt-4 text-sm text-text-muted">
          Showing {reports.length} of {total} reports
        </p>
      )}

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : reports.length === 0 ? (
        <Card className="mt-8 text-center py-16">
          <Archive className="mx-auto h-12 w-12 text-text-muted opacity-50" />
          <p className="mt-4 text-text-muted">No saved reports yet</p>
          <p className="mt-1 text-sm text-text-muted">
            Every scan you run while logged in is automatically stored here.
          </p>
          <Link to={ROUTES.HOME}>
            <Button variant="accent" className="mt-4">Analyze a Website</Button>
          </Link>
        </Card>
      ) : (
        <div className="mt-8 space-y-4">
          {reports.map((report, i) => (
            <motion.div
              key={report._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="group flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between hover:border-primary/30 transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{extractDomain(report.url)}</h3>
                    <a href={report.url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <p className="mt-1 text-sm text-text-muted truncate">{report.url}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    Saved {new Date(report.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold gradient-text">{avgScore(report.scores)}</div>
                    <div className="text-xs text-text-muted">Avg Score</div>
                  </div>
                  <div className="hidden sm:grid sm:grid-cols-5 sm:gap-2">
                    {Object.entries(report.scores).map(([key, val]) => (
                      <div key={key} className="text-center">
                        <div className="text-sm font-semibold text-primary">{val}</div>
                        <div className="text-[10px] text-text-muted capitalize">{key.slice(0, 4)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Link to={`${ROUTES.REPORT}/${report._id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(report._id)}>
                      <Trash2 className="h-4 w-4 text-red-400" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
