/**
 * @file HomeHistorySection.tsx
 * Fitur Home: Salam pembuka faktual dengan latar foto alami
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';

export const HomeHistorySection: React.FC = () => {
  return (
    <section
      id="home"
      aria-labelledby="heading-home"
      className="relative w-full min-h-[88vh] sm:min-h-[94vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-16 pb-24 sm:pt-20 sm:pb-32"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <img
          src="/images/home-hero-bg.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(40, 15, 22, 0.25) 0%, rgba(40, 15, 22, 0.38) 55%, rgba(30, 10, 16, 0.52) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl text-center space-y-5 sm:space-y-6 mx-auto px-2 sm:px-4">
        <p className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur-md border border-white/30 bg-white/20 text-white">
          Catatan Pribadi FlorisaStoria
        </p>

        <h1
          id="heading-home"
          className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif leading-tight tracking-tight text-white drop-shadow-lg"
        >
          Cerita Tentang Kenapa Aku Suka Bunga
        </h1>

        <p className="text-sm sm:text-lg lg:text-xl leading-relaxed text-white/95 max-w-xl mx-auto drop-shadow-md font-light">
          Website pribadi Fidyah Ayu Damayanti yang berisi cerita bagaimana aku mulai menyukai
          bunga beserta daftar 10 bunga yang kusuka.
        </p>

        <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
          <a
            href="#about"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-lg hover:scale-105 active:scale-95 bg-rose-500 hover:bg-rose-600 text-white"
          >
            <span>Baca Ceritaku</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#daftar-bunga"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-105 active:scale-95 backdrop-blur-md border border-white/50 text-white hover:bg-white/20 shadow-md bg-white/15"
          >
            <span>Lihat Daftar Bunga</span>
          </a>
        </div>
      </div>
    </section>
  );
};
