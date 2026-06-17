import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ScanTerminalProps {
  logs: string[];
  url: string;
}

export function ScanTerminal({ logs, url }: ScanTerminalProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="glass relative overflow-hidden rounded-2xl font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <div className="h-3 w-3 rounded-full bg-red-500/80" />
        <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
        <div className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="ml-2 text-xs text-text-muted">pulseiq-scanner — {url}</span>
      </div>

      <div className="h-80 overflow-y-auto p-4 space-y-1">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-accent"
        >
          $ pulseiq scan --url {url}
        </motion.p>
        {logs.map((log, i) => (
          <motion.p
            key={`${log}-${i}`}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-text-muted"
          >
            {log}
          </motion.p>
        ))}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block h-4 w-2 bg-accent"
        />
        <div ref={endRef} />
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-bg-deep/50 to-transparent" />
    </div>
  );
}
