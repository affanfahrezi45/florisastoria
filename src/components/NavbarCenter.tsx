/**
 * @file NavbarCenter.tsx
 * Komponen Navigasi Atas Rata Tengah
 */

import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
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
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'daftar-bunga', label: 'Daftar Bunga' },
  ] as const;

  return (
    <header className={`site-header ${isScrolled ? 'shadow-sm' : ''}`} role="banner">
      <div className="site-header__container">
        <a href="#home" className="site-header__brand" aria-label="Beranda FlorisaStoria">
          <span>FlorisaStoria</span>
        </a>

        <nav className="navbar-center" aria-label="Navigasi Utama FlorisaStoria">
          <ul className="navbar-center__list" role="menubar">
            {navItems.map((item) => {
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
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="theme-toggle"
            aria-label={
              currentTheme === 'light'
                ? 'Beralih ke mode gelap'
                : 'Beralih ke mode terang'
            }
            title={
              currentTheme === 'light'
                ? 'Aktifkan Mode Gelap'
                : 'Aktifkan Mode Terang'
            }
          >
            {currentTheme === 'light' ? (
              <>
                <Moon className="w-4 h-4 text-rose-700" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Gelap</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-rose-300" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Terang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
