/**
 * @file App.tsx
 * Komponen Utama Perakit Halaman FlorisaStoria
 */

import React, { useState, useEffect } from 'react';
import { useThemeMode } from './hooks/useThemeMode';
import { FlowerItem } from './types/flower.types';
import { NavbarCenter } from './components/NavbarCenter';
import { HomeHistorySection } from './components/HomeHistorySection';
import { AboutLoveStorySection } from './components/AboutLoveStorySection';
import { FlowerCatalogGrid } from './components/FlowerCatalogGrid';
import { FlowerDetailModal } from './components/FlowerDetailModal';
import { WarmFooter } from './components/WarmFooter';
import { FallingPetals } from './components/FallingPetals';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useThemeMode();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedFlower, setSelectedFlower] = useState<FlowerItem | null>(null);

  useEffect(() => {
    const handleScroll = (): void => {
      const sections = ['home', 'about', 'daftar-bunga'] as const;
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen transition-colors duration-300 flex flex-col"
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
      }}
    >
      <FallingPetals />

      <NavbarCenter
        currentTheme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <HomeHistorySection />

      <main id="main-content" className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-24">
        <AboutLoveStorySection />
        <FlowerCatalogGrid onSelectFlower={setSelectedFlower} />
      </main>

      <WarmFooter />

      <FlowerDetailModal
        flower={selectedFlower}
        onClose={() => setSelectedFlower(null)}
      />
    </div>
  );
};

export default App;
