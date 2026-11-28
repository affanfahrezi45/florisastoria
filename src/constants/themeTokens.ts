/**
 * @file themeTokens.ts
 * Design Tokens dan Palet Warna Romantis Hangat (Warm Romantic Rose & Velvet Pink)
 * Perpaduan lembut antara pink kelopak bunga, putih hangat, dengan sentuhan kemerahan romantis.
 * Sesuai Standar Strict ES6+ const, Tanpa var.
 */

import { ThemeMode } from '../types/flower.types';

export interface ThemePalette {
  readonly bgPrimary: string;
  readonly bgSurface: string;
  readonly bgElevated: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly accentPrimary: string;
  readonly accentWarm: string;
  readonly borderSubtle: string;
  readonly shadowSoft: string;
}

/**
 * Palet warna pink romantis hangat yang dirancang lembut dan nyaman di mata (Zero Eye-Strain).
 * Menggunakan deklarasi const penuh dengan Readonly assertion (as const).
 */
export const WARM_NATURAL_THEMES: Record<ThemeMode, ThemePalette> = {
  light: {
    bgPrimary: '#FFF9FA',      // Putih kelopak lembut bernuansa hangat (Soft Blossom White)
    bgSurface: '#FDF0F3',      // Pink pastel lembut kental (Warm Petal Blush)
    bgElevated: 'rgba(253, 240, 243, 0.90)',
    textPrimary: '#3A1E24',    // Mawar kayu tua berkarakter lembut & terbaca jelas (Deep Rosewood Charcoal)
    textSecondary: '#7A4B56',  // Abu mawar teduh (Warm Mauve Cedar)
    accentPrimary: '#C53D5C',  // Merah mawar romantis (Romantic Floral Rose Crimson)
    accentWarm: '#E85D75',     // Pink merah ceri hangat (Warm Cherry Blossom Rose)
    borderSubtle: '#F4D3D9',   // Garis kelopak pink halus (Soft Rose Quartz Line)
    shadowSoft: '0 0.5rem 1.75rem -0.25rem rgba(197, 61, 92, 0.10)',
  },
  dark: {
    bgPrimary: '#1A0F13',      // Beludru malam mawar gelap hangat (Velvet Midnight Rose)
    bgSurface: '#28151B',      // Anggur mawar panggang lembut (Warm Cocoa Plum)
    bgElevated: 'rgba(40, 21, 27, 0.90)',
    textPrimary: '#FFF0F3',    // Putih linen merah muda hangat (Warm Linen Petal)
    textSecondary: '#DCAEB8',  // Abu pink lembut menenangkan (Soft Blush Taupe)
    accentPrimary: '#FF6B8B',  // Pink sakura bercahaya (Luminous Cherry Blossom Pink)
    accentWarm: '#FF859D',     // Merah muda stroberi lembut (Radiant Strawberry Rose)
    borderSubtle: '#4A242F',   // Garis kayu kenari kemerahan (Deep Wine Rose Line)
    shadowSoft: '0 0.5rem 1.75rem -0.25rem rgba(0, 0, 0, 0.50)',
  },
} as const;

/**
 * Menyinkronkan objek konstanta TypeScript langsung ke properti root dokumen
 * Mendukung CSS custom properties var(--color-*)
 */
export const applyThemeTokensToRoot = (mode: ThemeMode): void => {
  const selectedPalette = WARM_NATURAL_THEMES[mode];
  const rootElement = document.documentElement;

  rootElement.setAttribute('data-theme', mode);
  rootElement.style.setProperty('--color-bg-primary', selectedPalette.bgPrimary);
  rootElement.style.setProperty('--color-bg-surface', selectedPalette.bgSurface);
  rootElement.style.setProperty('--color-bg-elevated', selectedPalette.bgElevated);
  rootElement.style.setProperty('--color-text-primary', selectedPalette.textPrimary);
  rootElement.style.setProperty('--color-text-secondary', selectedPalette.textSecondary);
  rootElement.style.setProperty('--color-accent-primary', selectedPalette.accentPrimary);
  rootElement.style.setProperty('--color-accent-warm', selectedPalette.accentWarm);
  rootElement.style.setProperty('--color-border-subtle', selectedPalette.borderSubtle);
  rootElement.style.setProperty('--shadow-card', selectedPalette.shadowSoft);
};

