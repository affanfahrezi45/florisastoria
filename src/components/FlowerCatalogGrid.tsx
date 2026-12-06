/**
 * @file FlowerCatalogGrid.tsx
 * Fitur Daftar Bunga: Menampilkan 10 bunga yang disukai penulis
 */

import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, RotateCcw } from 'lucide-react';
import { FlowerItem, FlowerRegion } from '../types/flower.types';
import { FLOWER_CATALOG } from '../constants/flowerCatalogData';

const REGIONS: readonly FlowerRegion[] = [
  'Semua Wilayah',
  'Nusantara',
  'Timur Tengah',
  'Asia Timur',
  'Asia Tengah',
  'Eropa',
  'Amerika',
] as const;

interface FlowerCatalogGridProps {
  readonly onSelectFlower: (flower: FlowerItem) => void;
}

export const FlowerCatalogGrid: React.FC<FlowerCatalogGridProps> = ({ onSelectFlower }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<FlowerRegion>('Semua Wilayah');

  const filteredFlowers = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return FLOWER_CATALOG.filter((flower) => {
      const matchRegion =
        selectedRegion === 'Semua Wilayah' || flower.region === selectedRegion;

      const matchKeyword =
        !keyword ||
        flower.name.toLowerCase().includes(keyword) ||
        flower.scientificName.toLowerCase().includes(keyword) ||
        flower.originPlace.toLowerCase().includes(keyword) ||
        flower.historyStory.toLowerCase().includes(keyword) ||
        flower.bloomingTrait.toLowerCase().includes(keyword);

      return matchRegion && matchKeyword;
    });
  }, [searchQuery, selectedRegion]);

  const handleResetFilters = (): void => {
    setSearchQuery('');
    setSelectedRegion('Semua Wilayah');
  };

  return (
    <section id="daftar-bunga" className="flower-catalog space-y-6" aria-labelledby="heading-catalog">
      <header className="flower-catalog__header">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b"
          style={{ borderColor: 'var(--color-border-subtle)' }}
        >
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--color-accent-primary)' }}
            >
              Koleksi Bunga Pilihan
            </p>
            <h2 id="heading-catalog" className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              Daftar 10 Bunga yang Disukai
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              Catatan asal wilayah, era sejarah, dan ringkasan cerita masing-masing bunga.
            </p>
          </div>

          <div className="w-full md:w-80 relative">
            <label htmlFor="search-flower" className="sr-only">
              Cari nama bunga, nama ilmiah, atau tempat tumbuh
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--color-text-secondary)' }}
                aria-hidden="true"
              />
              <input
                id="search-flower"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari mawar, nusantara, persia..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm border focus:outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--color-bg-surface)',
                  borderColor: 'var(--color-border-subtle)',
                  color: 'var(--color-text-primary)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="flower-catalog__controls">
          <div className="text-xs font-semibold" style={{ color: 'var(--color-text-secondary)' }}>
            Wilayah Asal:
          </div>

          <ul className="flower-catalog__tabs" role="tablist">
            {REGIONS.map((region) => {
              const isActive = selectedRegion === region;
              return (
                <li key={region} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedRegion(region)}
                    className={`flower-catalog__tab-btn ${
                      isActive ? 'flower-catalog__tab-btn--active' : ''
                    }`}
                  >
                    {region}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            Menampilkan <strong>{filteredFlowers.length}</strong> dari {FLOWER_CATALOG.length} bunga
          </div>
        </div>
      </header>

      {filteredFlowers.length > 0 ? (
        <div
          className="flower-grid-2d"
          role="region"
          aria-label="Katalog Daftar Bunga"
        >
          {filteredFlowers.map((flower) => (
            <article key={flower.id} className="flower-card">
              <figure className="flower-card__media">
                <img
                  src={flower.imageUrl}
                  alt={`Foto kelopak bunga ${flower.name}`}
                  className="flower-card__image"
                  loading="lazy"
                />
                <span className="flower-card__region-badge">
                  {flower.region}
                </span>
                <span className="flower-card__family-badge">
                  {flower.botanicalFamily}
                </span>
              </figure>

              <div className="flower-card__body">
                <header className="flower-card__header">
                  <h3 className="flower-card__title">
                    {flower.name}
                  </h3>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="flower-card__scientific">
                      {flower.scientificName}
                    </p>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: 'var(--color-bg-primary)',
                        borderColor: 'var(--color-border-subtle)',
                        color: 'var(--color-accent-warm)',
                      }}
                    >
                      {flower.originPlace.split('(')[0].trim()}
                    </span>
                  </div>
                </header>

                <div className="space-y-2 flex-grow mb-4">
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                    {flower.unifiedStory}
                  </p>
                </div>
              </div>

              <footer className="flower-card__footer">
                <div className="truncate pr-2">
                  <span className="font-semibold text-xs" style={{ color: 'var(--color-accent-primary)' }}>
                    Ciri:
                  </span>{' '}
                  <span className="text-xs truncate">{flower.bloomingTrait.split('.')[0]}.</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectFlower(flower)}
                  className="flower-card__action-btn shrink-0"
                  aria-label={`Baca detail bunga ${flower.name}`}
                >
                  <span>Kisah Lengkap</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div
          className="text-center py-16 px-4 rounded-3xl border space-y-4"
          style={{
            backgroundColor: 'var(--color-bg-surface)',
            borderColor: 'var(--color-border-subtle)',
          }}
        >
          <h3 className="text-xl font-bold font-serif" style={{ color: 'var(--color-text-primary)' }}>
            Belum Ada Bunga yang Cocok
          </h3>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
            Tidak ditemukan bunga dengan kata kunci &ldquo;<strong>{searchQuery}</strong>&rdquo; pada filter wilayah yang dipilih.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold border transition-all hover:scale-105"
            style={{
              backgroundColor: 'var(--color-accent-primary)',
              color: '#FFF9FA',
              borderColor: 'var(--color-accent-primary)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kembalikan Semua Bunga</span>
          </button>
        </div>
      )}
    </section>
  );
};
