export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ReportScores {
  performance: number;
  seo: number;
  accessibility: number;
  security: number;
  bestPractices: number;
}

export interface Technology {
  name: string;
  category: string;
  confidence: number;
}

export interface Report {
  _id: string;
  userId: string;
  websiteId?: string;
  url: string;
  status: 'pending' | 'scanning' | 'completed' | 'failed';
  scores: ReportScores;
  performance: {
    metrics: Record<string, string | number>;
    recommendations: string[];
  };
  seo: {
    findings: Record<string, unknown>;
    recommendations: string[];
  };
  accessibility: {
    issues: Array<{ type: string; description: string; count?: number }>;
    recommendations: string[];
  };
  security: {
    headers: Record<string, string | boolean>;
    ssl: Record<string, unknown>;
    recommendations: string[];
  };
  technologies: Technology[];
  scanDuration?: number;
  errorMessage?: string;
  createdAt: string;
}

export interface ScanStage {
  stage: string;
  progress: number;
  message: string;
}

export interface ReportListResponse {
  reports: Report[];
  total: number;
  page: number;
  limit: number;
}

export interface ReportStats {
  total: number;
  completed: number;
  failed: number;
  recent: Array<Pick<Report, '_id' | 'url' | 'scores' | 'createdAt' | 'scanDuration'>>;
}

export interface MetricPoint {
  _id: string;
  websiteId: string;
  reportId: string;
  date: string;
  scores: ReportScores;
}
