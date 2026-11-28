/**
 * @file NavbarCenter.tsx
 * Komponen Navigasi Atas Rata Tengah (Top-Center Navbar Flexbox 1D)
 * Sesuai Spesifikasi PRD Bagian 02 & 03
 */

import React, { useState, useEffect } from 'react';
import { Sun, Moon, Flower2, Heart, BookOpen, Compass } from 'lucide-react';
import { ThemeMode } from '../types/flower.types';

interface NavbarCenterProps {
  readonly currentTheme: ThemeMode;
  readonly onToggleTheme: () => void;
  readonly activeSection: string;
}

export const NavbarCenter: React.FC<NavbarCenterProps> = ({
  currentTheme,
  onToggleTheme,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'about', label: 'About', icon: Heart },
    { id: 'daftar-bunga', label: 'Daftar Bunga', icon: BookOpen },
  ] as const;

  return (
    <header className={`site-header ${isScrolled ? 'shadow-sm' : ''}`} role="banner">
      <div className="site-header__container">
        {/* Brand Kiri */}
        <a href="#home" className="site-header__brand" aria-label="Beranda FlorisaStoria">
          <Flower2 className="w-6 h-6 text-rose-600 dark:text-rose-400" aria-hidden="true" />
          <span>FlorisaStoria</span>
          <span className="site-header__brand-badge">Romansa Botani</span>
        </a>

        {/* Menu Navigasi Tengah (Flexbox 1D Rata Tengah) */}
        <nav className="navbar-center" aria-label="Navigasi Utama FlorisaStoria">
          <ul className="navbar-center__list" role="menubar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="navbar-center__item" role="none">
                  <a
                    href={`#${item.id}`}
                    role="menuitem"
                    className={`navbar-center__link ${
                      isActive ? 'navbar-center__link--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Aksi Kanan: Tombol Pengubah Mode Terang / Gelap */}
        <div className="site-header__actions flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle"
            aria-label={
              currentTheme === 'light'
                ? 'Beralih ke mode malam yang teduh'
                : 'Beralih ke mode siang yang hangat'
            }
            title={
              currentTheme === 'light'
                ? 'Aktifkan Mode Teduh (Gelap)'
                : 'Aktifkan Mode Hangat (Terang)'
            }
          >
            {currentTheme === 'light' ? (
              <>
                <Moon className="w-4 h-4 text-rose-700" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Teduh</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-rose-300" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Hangat</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

