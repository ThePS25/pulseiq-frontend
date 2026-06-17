import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { scanApi } from '@/services/api';
import { useScanStore } from '@/store/scanStore';
import { ROUTES } from '@/constants';
import { normalizeUrl } from '@/utils/url';

export function useScan(url: string) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { scanId, setScanId, updateStage, addLog, currentStage } = useScanStore();

  const onScanComplete = useCallback(
    (reportId: string) => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['report-stats'] });
      addLog('Report saved to your library!');
      setTimeout(() => navigate(`${ROUTES.REPORT}/${reportId}`), 800);
    },
    [queryClient, addLog, navigate],
  );
  const startScan = useCallback(async () => {
    try {
      addLog('Initializing PulseIQ scanner...');
      const normalized = normalizeUrl(url);
      const { data } = await scanApi.start(normalized);
      setScanId(data.scanId);
      addLog(`Scan ID: ${data.scanId}`);
    } catch (error) {
      addLog('Failed to start scan. Please try again.');
      console.error(error);
    }
  }, [url, setScanId, addLog]);

  useEffect(() => {
    if (!scanId) return;

    const token = localStorage.getItem('pulseiq_token');
    const eventSource = new EventSource(`${scanApi.streamUrl(scanId)}`, {
      withCredentials: false,
    });

    // EventSource doesn't support custom headers — poll as fallback
    eventSource.close();

    const pollInterval = setInterval(async () => {
      try {
        const { data } = await scanApi.status(scanId);
        if (data.progress) {
          updateStage(data.progress);
        }
        if (data.status === 'completed' && data.reportId) {
          clearInterval(pollInterval);
          onScanComplete(String(data.reportId));
        }
        if (data.status === 'failed') {
          clearInterval(pollInterval);
          addLog('Scan failed. Please try again.');
        }
      } catch {
        // ignore poll errors
      }
    }, 1500);

    // Also try SSE with fetch for auth header
    const controller = new AbortController();
    fetch(scanApi.streamUrl(scanId), {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then(async (response) => {
      const reader = response.body?.getReader();
      if (!reader) return;

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const stage = JSON.parse(line.slice(6));
              updateStage(stage);
              if (stage.stage === 'completed') {
                clearInterval(pollInterval);
                const statusRes = await scanApi.status(scanId);
                if (statusRes.data.reportId) {
                  onScanComplete(String(statusRes.data.reportId));
                }
              }
            } catch {
              // ignore parse errors
            }
          }
        }
      }
    }).catch(() => {
      // SSE failed, polling continues
    });

    return () => {
      clearInterval(pollInterval);
      controller.abort();
    };
  }, [scanId, updateStage, addLog, onScanComplete]);

  return { startScan, currentStage, scanId };
}
