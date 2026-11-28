/**
 * @file useThemeMode.ts
 * Custom hook untuk manajemen tema terang / gelap dengan sinkronisasi ke DOM root
 * Menggunakan deklarasi const ketat (ES6+) dan localStorage persistensi.
 */

import { useState, useEffect, useCallback } from 'react';
import { ThemeMode } from '../types/flower.types';
import { applyThemeTokensToRoot } from '../constants/themeTokens';

const STORAGE_KEY = 'florisastoria_theme_mode' as const;

export const useThemeMode = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    // 1. Cek local storage terlebih dahulu
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // Abaikan jika localStorage tidak dapat diakses
    }

    // 2. Fallback ke preferensi sistem operasi
    if (typeof window !== 'undefined' && window.matchMedia) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }

    return 'light';
  });

  // Terapkan token tema setiap kali nilai tema berubah
  useEffect(() => {
    applyThemeTokensToRoot(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Abaikan kegagalan penyimpanan lokal
    }
  }, [theme]);

  // Dengarkan perubahan preferensi warna sistem
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // Hanya update otomatis jika pengguna belum pernah memilih manual di localStorage
      const hasSavedPreference = Boolean(localStorage.getItem(STORAGE_KEY));
      if (!hasSavedPreference) {
        const nextTheme: ThemeMode = e.matches ? 'dark' : 'light';
        setTheme(nextTheme);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
  } as const;
};

