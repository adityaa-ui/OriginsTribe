'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type OtTheme = 'obsidian' | 'linen' | 'cedar';

export const OT_THEME_META: Record<
  OtTheme,
  { label: string; dotColor: string; description: string }
> = {
  obsidian: {
    label: 'Obsidian',
    dotColor: '#0A110E',
    description: 'Deep Forest Obsidian canvas',
  },
  linen: {
    label: 'Warm Linen',
    dotColor: '#F2F0E8',
    description: 'Classic Stone Mist & Canopy',
  },
  cedar: {
    label: 'Cedar Editorial',
    dotColor: '#B86B43',
    description: 'Aged Cedar editorial typography',
  },
};

const STORAGE_KEY = 'ot-theme-v1';

interface ThemeContextValue {
  theme: OtTheme;
  setTheme: (next: OtTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'cedar',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<OtTheme>('cedar');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as OtTheme | null;
      if (saved === 'obsidian' || saved === 'linen' || saved === 'cedar') {
        setThemeState(saved);
        document.documentElement.setAttribute('data-ot-theme', saved);
        return;
      }
    } catch {
      // Ignore storage errors
    }
    document.documentElement.setAttribute('data-ot-theme', 'cedar');
  }, []);

  const setTheme = (next: OtTheme) => {
    setThemeState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-ot-theme', next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useOtTheme() {
  return useContext(ThemeContext);
}
