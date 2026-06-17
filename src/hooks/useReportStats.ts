import { useQuery } from '@tanstack/react-query';
import { reportApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export function useReportStats() {
  const { user } = useAuthStore();

  return useQuery({
    queryKey: ['report-stats'],
    queryFn: () => reportApi.stats().then((r) => r.data),
    enabled: !!user,
    staleTime: 1000 * 60,
  });
}
