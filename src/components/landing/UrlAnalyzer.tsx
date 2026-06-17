import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/constants';
import { isValidUrl } from '@/utils/url';
import { useAuthStore } from '@/store/authStore';
import { useScanStore } from '@/store/scanStore';
import { createScanKey } from '@/utils/scanSession';

interface UrlAnalyzerProps {
  large?: boolean;
}

export function UrlAnalyzer({ large }: UrlAnalyzerProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { setUrl: setScanUrl } = useScanStore();

  const handleAnalyze = () => {
    if (!url.trim()) {
      setError('Enter a website URL');
      return;
    }
    if (!isValidUrl(url)) {
      setError('Please enter a valid URL');
      return;
    }

    setError('');
    setScanUrl(url);

    if (!user) {
      navigate(ROUTES.HOME, { state: { redirectTo: ROUTES.SCAN, url, scanKey: createScanKey() } });
      return;
    }

    navigate(ROUTES.SCAN, { state: { url, scanKey: createScanKey() } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full max-w-2xl"
    >
      <div
        className={`glass relative overflow-hidden rounded-2xl p-2 ${large ? 'neon-glow' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5" />
        <div className="relative flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Globe className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
            <Input
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
              placeholder="https://example.com"
              className={`pl-12 ${large ? 'h-14 text-base' : ''} border-0 bg-transparent focus:ring-0`}
            />
          </div>
          <Button
            variant="accent"
            size={large ? 'lg' : 'default'}
            onClick={handleAnalyze}
            className="shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            Analyze
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 text-sm text-red-400"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}
