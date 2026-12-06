/**
 * @file flower.types.ts
 * Kontrak tipe data TypeScript untuk katalog bunga FlorisaStoria
 */

export type ThemeMode = 'light' | 'dark';

export type FlowerRegion =
  | 'Semua Wilayah'
  | 'Nusantara'
  | 'Timur Tengah'
  | 'Asia Timur'
  | 'Asia Tengah'
  | 'Eropa'
  | 'Amerika';

export interface FlowerItem {
  readonly id: string;
  readonly name: string;
  readonly scientificName: string;
  readonly originPlace: string;
  readonly region: FlowerRegion;
  readonly historicalEra: string;
  readonly historyStory: string;
  readonly unifiedStory: string;
  readonly bloomingTrait: string;
  readonly symbolicMeaning: string;
  readonly imageUrl: string;
  readonly imageCaption: string;
  readonly accentColorTag: string;
  readonly botanicalFamily: string;
  readonly pollinators: readonly string[];
}

export interface StoryPhilosophy {
  readonly title: string;
  readonly description: string;
}
