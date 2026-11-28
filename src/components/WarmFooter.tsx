/**
 * @file WarmFooter.tsx
 * Fitur Footer: Sambutan Hangat & Ucapan Terima Kasih Telah Mampir
 * Sesuai Permintaan Desain Bersih & Elegan
 */

import React from 'react';
import { Flower2, ArrowUp } from 'lucide-react';

export const WarmFooter: React.FC = () => {
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="mt-24 border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--color-bg-surface)',
        borderColor: 'var(--color-border-subtle)',
      }}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-5 py-16 space-y-12">
        {/* Pesan Sambutan Hangat */}
        <section
          className="text-center max-w-2xl mx-auto space-y-5"
          aria-label="Pesan Hangat untuk Pengunjung"
        >
          <div
            className="inline-flex items-center justify-center p-3 rounded-full mb-1"
            style={{
              backgroundColor: 'var(--color-bg-primary)',
              color: 'var(--color-accent-warm)',
            }}
            aria-hidden="true"
          >
            <Flower2 className="w-8 h-8 animate-pulse" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif" style={{ color: 'var(--color-accent-primary)' }}>
            🌸 Terima Kasih Banyak Sudah Mampir ke Ruang Kecilku 🌸
          </h2>

          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            Senang sekali rasanya kamu sudah meluangkan waktu berharga untuk singgah di FlorisaStoria,
            membaca kisah di balik jutaan tahun evolusi kecantikan bunga, serta menyimak sekelumit cerita
            bagaimana seseorang yang istimewa membuka mataku terhadap keindahan dunia botani.
          </p>

          <p className="text-sm italic font-serif" style={{ color: 'var(--color-text-primary)' }}>
            "Semoga harimu selalu hangat, tenang, dan penuh warna indah—seperti bunga yang mekar tepat pada waktunya."
          </p>
        </section>

        {/* Garis Hias Botani */}
        <div className="botanical-divider" aria-hidden="true">
          <span className="botanical-divider__glyph">❦</span>
        </div>

        {/* Baris Brand & Tombol Kembali ke Atas */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          {/* Brand & Visi */}
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Flower2 className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span className="font-serif font-bold text-sm" style={{ color: 'var(--color-text-primary)' }}>
                FlorisaStoria
              </span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Katalog Sejarah & Kisah Bunga Dunia karya Fidyah Ayu Damayanti. Dirawat dengan rasa cinta pada alam dan keindahan botani.
            </p>
          </div>

          {/* Tombol Kembali ke Atas */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
              aria-label="Kembali ke bagian atas halaman"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke Atas</span>
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="pt-6 border-t text-center text-xs"
          style={{
            borderColor: 'var(--color-border-subtle)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <small>
            © {new Date().getFullYear()} FlorisaStoria. Hak Cipta Dilindungi Undang-Undang.
          </small>
        </div>
      </div>
    </footer>
  );
};
