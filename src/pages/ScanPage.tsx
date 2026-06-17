import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MissionControl } from '@/components/scan/MissionControl';
import { ScanTerminal } from '@/components/scan/ScanTerminal';
import { ScanRadar } from '@/components/scan/ScanRadar';
import { useScanStore } from '@/store/scanStore';
import { useScan } from '@/hooks/useScan';
import { extractDomain } from '@/utils/url';
import { createScanKey, markScanInitiated } from '@/utils/scanSession';

export function ScanPage() {
  const location = useLocation();
  const { url: storeUrl, currentStage, logs, reset } = useScanStore();
  const state = location.state as { url?: string; scanKey?: string } | null;
  const url = state?.url || storeUrl;
  const scanKey = state?.scanKey ?? createScanKey();

  const { startScan } = useScan(url);

  useEffect(() => {
    if (!url || !markScanInitiated(scanKey)) return;

    reset();
    startScan();
  }, [url, scanKey, reset, startScan]);

  const progress = currentStage?.progress ?? 0;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <p className="font-mono text-xs text-accent uppercase tracking-widest">Scanning Target</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{extractDomain(url)}</h1>
        <p className="mt-1 text-sm text-text-muted">{url}</p>
      </motion.div>

      <div className="mb-8 flex justify-center">
        <ScanRadar />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <MissionControl currentStage={currentStage} progress={progress} />
        <ScanTerminal logs={logs} url={url} />
      </div>
    </div>
  );
}
