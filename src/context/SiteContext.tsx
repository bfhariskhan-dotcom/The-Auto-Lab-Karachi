import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { PublicBootstrapData } from '../types';
import { DEFAULT_BOOTSTRAP_DATA } from '../data/defaultBootstrap';

interface SiteContextValue {
  data: PublicBootstrapData | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PublicBootstrapData | null>(DEFAULT_BOOTSTRAP_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 3000);
      const res = await fetch('/api/bootstrap', { signal: controller.signal });
      window.clearTimeout(timer);

      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const json = (await res.json()) as PublicBootstrapData;
        if (json && json.settings && Array.isArray(json.services)) {
          setData(json);
          return;
        }
      }
      // On static hosting (e.g. Hostinger), keep standalone static dataset
      setData(DEFAULT_BOOTSTRAP_DATA);
    } catch {
      // Gracefully use built-in workshop data when no Node backend is running
      setData(DEFAULT_BOOTSTRAP_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SiteContext.Provider value={{ data, loading, error, refresh }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
