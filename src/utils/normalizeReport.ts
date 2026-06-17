import type { Report } from '@/types';

const DEFAULT_SCORES = {
  performance: 0,
  seo: 0,
  accessibility: 0,
  security: 0,
  bestPractices: 0,
};

export function normalizeReport(raw: Partial<Report> & Pick<Report, '_id' | 'url'>): Report {
  return {
    _id: raw._id,
    userId: raw.userId ?? '',
    websiteId: raw.websiteId,
    url: raw.url,
    status: raw.status ?? 'completed',
    scores: { ...DEFAULT_SCORES, ...raw.scores },
    performance: {
      metrics: raw.performance?.metrics ?? {},
      recommendations: raw.performance?.recommendations ?? [],
    },
    seo: {
      findings: raw.seo?.findings ?? {},
      recommendations: raw.seo?.recommendations ?? [],
    },
    accessibility: {
      issues: raw.accessibility?.issues ?? [],
      recommendations: raw.accessibility?.recommendations ?? [],
    },
    security: {
      headers: raw.security?.headers ?? {},
      ssl: raw.security?.ssl ?? {},
      recommendations: raw.security?.recommendations ?? [],
    },
    technologies: raw.technologies ?? [],
    scanDuration: raw.scanDuration,
    errorMessage: raw.errorMessage,
    createdAt: raw.createdAt ?? new Date().toISOString(),
  };
}
