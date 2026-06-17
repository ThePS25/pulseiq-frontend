import { create } from 'zustand';
import type { ScanStage } from '@/types';

interface ScanState {
  url: string;
  scanId: string | null;
  currentStage: ScanStage | null;
  logs: string[];
  setUrl: (url: string) => void;
  setScanId: (id: string) => void;
  updateStage: (stage: ScanStage) => void;
  addLog: (message: string) => void;
  reset: () => void;
}

export const useScanStore = create<ScanState>((set) => ({
  url: '',
  scanId: null,
  currentStage: null,
  logs: [],

  setUrl: (url) => set({ url }),
  setScanId: (scanId) => set({ scanId, logs: [], currentStage: null }),
  updateStage: (stage) =>
    set((state) => ({
      currentStage: stage,
      logs: [...state.logs, `[${new Date().toLocaleTimeString()}] ${stage.message}`],
    })),
  addLog: (message) =>
    set((state) => ({
      logs: [...state.logs, `[${new Date().toLocaleTimeString()}] ${message}`],
    })),
  reset: () => set({ url: '', scanId: null, currentStage: null, logs: [] }),
}));
