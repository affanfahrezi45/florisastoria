/**
 * @file FlowerDetailModal.tsx
 * Modal Dialog Detail Bunga
 */

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FlowerItem } from '../types/flower.types';

interface FlowerDetailModalProps {
  readonly flower: FlowerItem | null;
  readonly onClose: () => void;
}

export const FlowerDetailModal: React.FC<FlowerDetailModalProps> = ({ flower, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (flower) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [flower, onClose]);

  if (!flower) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-flower-title"
      onClick={onClose}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full border bg-black/40 text-white hover:bg-black/60 transition-colors"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
          aria-label="Tutup jendela detail bunga"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl bg-neutral-200 dark:bg-neutral-800">
          <img
            src={flower.imageUrl}
            alt={flower.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-600/90 text-white">
                {flower.region}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm text-white">
                Familia: {flower.botanicalFamily}
              </span>
            </div>
            <h2 id="modal-flower-title" className="text-2xl sm:text-3xl font-bold font-serif">
              {flower.name}
            </h2>
            <p className="text-sm italic text-rose-200">
              {flower.scientificName}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border"
            style={{
              backgroundColor: 'var(--color-bg-primary)',
              borderColor: 'var(--color-border-subtle)',
            }}
          >
            <div>
              <strong className="block text-xs uppercase tracking-wider font-semibold" style={{ color: 'var(--color-accent-primary)' }}>
                Tempat Tumbuh Asli
              </strong>
              <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                {flower.originPlace}
              </p>
            </div>

            <div>
              <strong className="block text-xs uppercase tracking-wider font-semibold" style={{ color: 'var(--color-accent-warm)' }}>
                Jejak Era Sejarah
              </strong>
              <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-primary)' }}>
                {flower.historicalEra}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              Kisah Sejarah & Tempat Tumbuh
            </h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {flower.unifiedStory}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="p-4 rounded-xl border space-y-1.5"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-border-subtle)',
              }}
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
                Karakteristik Mekar
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {flower.bloomingTrait}
              </p>
            </div>

            <div
              className="p-4 rounded-xl border space-y-1.5"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-border-subtle)',
              }}
            >
              <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-warm)' }}>
                Makna & Simbolisme
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {flower.symbolicMeaning}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent-primary)' }}>
              Penyerbuk Alami
            </h4>
            <div className="flex flex-wrap gap-2">
              {flower.pollinators.map((pollinator, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs border font-medium"
                  style={{
                    backgroundColor: 'var(--color-bg-primary)',
                    borderColor: 'var(--color-border-subtle)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {pollinator}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t flex justify-end" style={{ borderColor: 'var(--color-border-subtle)' }}>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
              style={{
                backgroundColor: 'var(--color-accent-primary)',
                color: '#FFF9FA',
              }}
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
