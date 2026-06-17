import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Download, Zap, Search, Eye, Shield, ExternalLink } from 'lucide-react';
import { reportApi } from '@/services/api';
import { ScoreGauge } from '@/components/dashboard/ScoreGauge';
import { TechBadges } from '@/components/dashboard/TechBadges';
import { TrendCharts } from '@/components/dashboard/TrendCharts';
import { AnalysisPanel } from '@/components/dashboard/AnalysisPanel';
import { SavedReportBanner } from '@/components/reports/SavedReportBanner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { extractDomain } from '@/utils/url';
import { normalizeReport } from '@/utils/normalizeReport';
import {
  SCORE_DESCRIPTIONS,
  getPerformanceMetricDescription,
  getSeoMetricDescription,
  getSecurityMetricDescription,
  getAccessibilityDescription,
} from '@/constants/metricDescriptions';

export function ReportPage() {
  const { id } = useParams<{ id: string }>();

  const { data: report, isLoading, error } = useQuery({
    queryKey: ['report', id],
    queryFn: () => reportApi.get(id!).then((r) => normalizeReport(r.data)),
    enabled: !!id,
  });

  const { data: metrics = [] } = useQuery({
    queryKey: ['metrics', report?.websiteId],
    queryFn: () => reportApi.metrics(report!.websiteId!).then((r) => r.data),
    enabled: !!report?.websiteId,
  });

  const handleExportPdf = async () => {
    if (!id) return;
    const token = localStorage.getItem('pulseiq_token');
    const response = await fetch(reportApi.pdfUrl(id), {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pulseiq-${extractDomain(report?.url || '')}-report.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="text-center py-32">
        <p className="text-red-400">Report not found</p>
      </div>
    );
  }

  if (report.status === 'failed') {
    return (
      <div className="text-center py-32">
        <p className="text-red-400">Scan failed</p>
        <p className="mt-2 text-sm text-text-muted">{report.errorMessage || 'Please try scanning again.'}</p>
      </div>
    );
  }

  const seoFindings = (report.seo.findings ?? {}) as Record<string, unknown>;

  return (
    <div className="space-y-8">
      <SavedReportBanner />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="font-mono text-xs text-accent uppercase tracking-widest">Intelligence Report</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{extractDomain(report.url)}</h1>
          <a
            href={report.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-sm text-text-muted hover:text-primary transition-colors"
          >
            {report.url}
            <ExternalLink className="h-3 w-3" />
          </a>
          <p className="mt-1 text-xs text-text-muted">
            Scanned {new Date(report.createdAt).toLocaleString()}
            {report.scanDuration && ` · ${(report.scanDuration / 1000).toFixed(1)}s`}
          </p>
        </div>
        <Button variant="accent" onClick={handleExportPdf}>
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <ScoreGauge label="Performance" score={report.scores.performance} description={SCORE_DESCRIPTIONS.Performance} delay={0} />
        <ScoreGauge label="SEO" score={report.scores.seo} description={SCORE_DESCRIPTIONS.SEO} delay={100} />
        <ScoreGauge label="Accessibility" score={report.scores.accessibility} description={SCORE_DESCRIPTIONS.Accessibility} delay={200} />
        <ScoreGauge label="Security" score={report.scores.security} description={SCORE_DESCRIPTIONS.Security} delay={300} />
        <ScoreGauge label="Best Practices" score={report.scores.bestPractices} description={SCORE_DESCRIPTIONS['Best Practices']} delay={400} />
      </div>

      <TrendCharts metrics={metrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        <AnalysisPanel
          title="Performance"
          description="Core Web Vitals and loading metrics from Lighthouse"
          icon={<Zap className="h-5 w-5" />}
          items={Object.entries(report.performance.metrics).map(([label, value]) => ({
            label: label.replace(/([A-Z])/g, ' $1').trim(),
            value: String(value),
            description: getPerformanceMetricDescription(label),
          }))}
          recommendations={report.performance.recommendations}
          delay={0.2}
        />
        <AnalysisPanel
          title="SEO"
          description="Search engine visibility and discoverability signals"
          icon={<Search className="h-5 w-5" />}
          items={[
            { label: 'Title Tag', value: String(seoFindings.title || 'Missing'), description: getSeoMetricDescription('Title Tag') },
            { label: 'Meta Description', value: seoFindings.metaDescription ? 'Present' : 'Missing', description: getSeoMetricDescription('Meta Description') },
            { label: 'Canonical URL', value: !!seoFindings.canonical, description: getSeoMetricDescription('Canonical URL') },
            { label: 'Open Graph', value: !!(seoFindings.openGraph as Record<string, string>)?.title, description: getSeoMetricDescription('Open Graph') },
            { label: 'Twitter Card', value: !!seoFindings.twitterCard, description: getSeoMetricDescription('Twitter Card') },
            { label: 'robots.txt', value: !!seoFindings.robotsTxt, description: getSeoMetricDescription('robots.txt') },
            { label: 'sitemap.xml', value: !!seoFindings.sitemapXml, description: getSeoMetricDescription('sitemap.xml') },
            { label: 'H1 Count', value: (seoFindings.headings as { h1?: number })?.h1 ?? 0, description: getSeoMetricDescription('H1 Count') },
          ]}
          recommendations={report.seo.recommendations}
          delay={0.3}
        />
        <AnalysisPanel
          title="Accessibility"
          description="WCAG compliance and inclusive design checks"
          icon={<Eye className="h-5 w-5" />}
          items={report.accessibility.issues.map((issue) => ({
            label: issue.description,
            value: issue.count ?? '—',
            description: getAccessibilityDescription(issue.description),
          }))}
          recommendations={report.accessibility.recommendations}
          delay={0.4}
        />
        <AnalysisPanel
          title="Security"
          description="HTTP security headers and transport protection"
          icon={<Shield className="h-5 w-5" />}
          items={Object.entries(report.security.headers).map(([key, value]) => {
            const label = key.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
            return {
              label,
              value: typeof value === 'boolean' ? value : value ? 'Present' : 'Missing',
              description: getSecurityMetricDescription(label),
            };
          })}
          recommendations={report.security.recommendations}
          delay={0.5}
        />
      </div>

      <Card>
        <h3 className="mb-4 text-lg font-semibold">Technology Stack</h3>
        <TechBadges technologies={report.technologies} />
      </Card>
    </div>
  );
}
