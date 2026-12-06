/**
 * @file WarmFooter.tsx
 * Footer ringkas dan faktual tanpa bagian template berlebih
 */

import React from 'react';
import { ArrowUp } from 'lucide-react';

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
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="font-serif font-bold text-sm block" style={{ color: 'var(--color-text-primary)' }}>
            FlorisaStoria
          </span>
        </div>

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
    </footer>
  );
};
