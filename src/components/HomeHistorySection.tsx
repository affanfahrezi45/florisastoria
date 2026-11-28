/**
 * @file HomeHistorySection.tsx
 * Fitur Home: Hero Selamat Datang Penuh (Full-Width) dengan Latar Foto Alami
 * Bersih, Romantis, dan Hangat Sesuai Permintaan
 */

import React from 'react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

export const HomeHistorySection: React.FC = () => {
  return (
    <section
      id="home"
      aria-labelledby="heading-home"
      className="relative w-full min-h-[78vh] sm:min-h-[86vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 py-16 sm:py-24"
    >
      {/* Latar foto tajam memenuhi area hero tanpa lapisan blur. */}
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
              'linear-gradient(to bottom, rgba(40, 15, 22, 0.22) 0%, rgba(40, 15, 22, 0.34) 55%, rgba(30, 10, 16, 0.48) 100%)',
          }}
        />
      </div>

      {/* 2. Konten Sambutan Hangat (Rata Tengah & Responsif di Mobile maupun Desktop) */}
      <div className="relative z-10 w-full max-w-2xl text-center space-y-5 sm:space-y-6 mx-auto px-2 sm:px-4">
        {/* Badge Sambutan */}
        <div className="inline-flex items-center gap-2 rounded-full px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-md border border-white/30 bg-white/20 text-white">
          <Sparkles className="w-3.5 h-3.5 text-rose-200 fill-current" aria-hidden="true" />
          <span>Selamat Datang di Ruang Bunga</span>
        </div>

        {/* Judul Selamat Datang */}
        <h1
          id="heading-home"
          className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif leading-tight tracking-tight text-white drop-shadow-lg"
        >
          Selamat Datang di FlorisaStoria
        </h1>

        {/* Kata-kata Ucapan Selamat Datang Hangat & Singkat */}
        <p className="text-sm sm:text-lg lg:text-xl leading-relaxed text-white/95 max-w-xl mx-auto drop-shadow-md font-light">
          Senang sekali menyambut kehadiranmu di sini. FlorisaStoria adalah ruang persembahan hangat
          untuk merayakan keindahan kelopak bunga, menyimak kisah di balik mekarnya,
          serta menemukan ketenangan di setiap warna semesta.
        </p>

        {/* Kalimat Puitis Penutup */}
        <p className="text-xs sm:text-base italic text-rose-100 font-serif drop-shadow-sm">
          "Semoga setiap langkahmu di sini membawa kehangatan dan senyuman yang mekar indah."
        </p>

        {/* Tombol Aksi Cepat */}
        <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
          <a
            href="#daftar-bunga"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-lg hover:scale-105 active:scale-95 bg-rose-500 hover:bg-rose-600 text-white"
          >
            <span>Telusuri Daftar Bunga</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-105 active:scale-95 backdrop-blur-md border border-white/50 text-white hover:bg-white/20 shadow-md bg-white/15"
          >
            <Heart className="w-4 h-4 fill-current text-rose-200" aria-hidden="true" />
            <span>Kisah Tentangku</span>
          </a>
        </div>
      </div>
    </section>
  );
};
