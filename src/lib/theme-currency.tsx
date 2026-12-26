import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { REGIONS } from './regions';
import type { CurrencyCode, RegionInfo } from './types';

type ThemeMode = 'light' | 'dark';

interface AppPreferencesValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  region: RegionInfo;
}

const AppPreferencesContext = createContext<AppPreferencesValue | null>(null);

export function AppPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('wql_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('wql_currency');
      if (saved === 'USD' || saved === 'GBP' || saved === 'CAD' || saved === 'AUD') return saved;
      return 'USD';
    } catch {
      return 'USD';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('wql_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem('wql_currency', next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      currency,
      setCurrency,
      region: REGIONS[currency],
    }),
    [theme, currency]
  );

  return <AppPreferencesContext.Provider value={value}>{children}</AppPreferencesContext.Provider>;
}

export function usePreferences(): AppPreferencesValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within AppPreferencesProvider');
  }
  return ctx;
}
