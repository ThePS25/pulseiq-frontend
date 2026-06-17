import axios from 'axios';
import type { AuthResponse, MetricPoint, Report, ReportListResponse, ReportStats, ScanStage, User } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || '';

export const api = axios.create({
  baseURL: API_URL ? `${API_URL}/api` : '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pulseiq_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  login: (data: { email: string; password: string }) => api.post<AuthResponse>('/auth/login', data),
  me: () => api.get<User>('/auth/me'),
  logout: () => api.post('/auth/logout'),
  googleUrl: () => `${API_URL || ''}/api/auth/google`,
};

export const scanApi = {
  start: (url: string) => api.post<{ scanId: string }>('/scan', { url }),
  status: (id: string) =>
    api.get<{ status: string; progress: ScanStage; reportId?: string }>(`/scan/${id}/status`),
  result: (id: string) => api.get<Report>(`/scan/${id}`),
  streamUrl: (id: string) => `${API_URL || ''}/api/scan/${id}/stream`,
};

export const reportApi = {
  list: (params?: { search?: string; sort?: string; order?: string; scoreCategory?: string; page?: number }) =>
    api.get<ReportListResponse>('/reports', { params }),
  stats: () => api.get<ReportStats>('/reports/stats'),
  get: (id: string) => api.get<Report>(`/reports/${id}`),
  delete: (id: string) => api.delete(`/reports/${id}`),
  pdfUrl: (id: string) => `${API_URL || ''}/api/reports/${id}/pdf`,
  metrics: (websiteId: string) => api.get<MetricPoint[]>(`/reports/metrics/${websiteId}`),
};
