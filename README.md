# 🌿 FlorisaStoria — Ensiklopedia & Sejarah Botani Dunia

> Website Katalog Bunga Interaktif Berbasis Semantic HTML5, React 18 (TypeScript Strict `const`), & Standar Industri CSS Modern dengan Palet Warna Romantis Hangat (*Warm Romantic Rose & Petal White*).

---

## 📖 Ringkasan Proyek & Visi

**FlorisaStoria** adalah aplikasi Single Page Application (SPA) yang menggabungkan:
1. **Narasi Sains & Evolusi Botani**: Mengapa bunga berevolusi menjadi sangat indah selama lebih dari 130 juta tahun (ko-evolusi penyerbuk, pigmen antosianin & karotenoid, serta geometri Fibonacci).
2. **Kisah Personal yang Hangat**: Perjalanan penulis yang awalnya tidak memperhatikan tanaman, namun jatuh cinta pada dunia bunga karena memiliki kekasih yang sangat menyukai bunga.
3. **Katalog Interaktif 2D CSS Grid**: Ensiklopedia berisi nama bunga, nama binomial ilmiah, tempat tumbuh asli geografis, era sejarah penemuan, serta karakteristik mekar dan mitra penyerbuk alami.
4. **Desain Natural Romantis Hangat**: Palet warna *Warm Petal Blush* (Terang) dan *Velvet Midnight Rose* (Gelap) yang ramah di mata (*zero eye-strain*) dan lulus uji kontras WCAG 2.1 AA.

---

## 🛠️ Tech Stack & Arsitektur

- **Framework**: React 18 + Vite + TypeScript (Strict Mode)
- **Aturan Deklarasi**: 100% menggunakan `const` (ES6+), keyword lawas `var` dilarang sepenuhnya.
- **Styling**: Tailwind CSS + Modular CSS (BEM Methodology, Low Specificity, 2D CSS Grid, GPU Transform Animation).
- **Icons**: Lucide React.
- **Aksesibilitas (A11y)**: WCAG 2.1 AA, Skip-link keyboard, `:focus-visible`, deteksi `prefers-reduced-motion` dan `prefers-color-scheme`.

---

## 📂 Struktur Direktori

```text
florisastoria-web/
├── index.html                        # Entry HTML5 Semantik dengan data-theme="light" & Skip Link
├── package.json                      # Konfigurasi dependensi dan scripts
├── tsconfig.json                     # Konfigurasi Strict TypeScript
├── tailwind.config.ts                # Konfigurasi Tailwind terintegrasi Design Tokens
├── .eslintrc.cjs                     # Validasi aturan no-var & prefer-const
├── .stylelintrc.json                 # Validasi spesifisitas rendah
└── src/
    ├── main.tsx                      # Entry point React
    ├── App.tsx                       # Komponen perakit halaman utama
    ├── types/
    │   └── flower.types.ts           # Kontrak tipe data TypeScript (FlowerItem, ThemeMode)
    ├── constants/
    │   ├── themeTokens.ts            # Objek konstanta warna & sinkronisasi root CSS
    │   └── flowerCatalogData.ts      # Dataset ensiklopedia bunga & pilar evolusi
    ├── hooks/
    │   └── useThemeMode.ts           # Hook tema terang/gelap dengan localStorage & matchMedia
    ├── components/
    │   ├── NavbarCenter.tsx          # Navigasi atas rata tengah (Flexbox 1D)
    │   ├── HomeHistorySection.tsx    # Fitur Home: Evolusi kecantikan bunga 130 juta tahun
    │   ├── AboutLoveStorySection.tsx # Fitur About: Cerita personal suka bunga karena pacar
    │   ├── FlowerCatalogGrid.tsx     # Fitur Daftar Bunga: CSS Grid 2 Dimensi + Filter
    │   ├── FlowerDetailModal.tsx     # Modal ensiklopedia detail & sejarah lengkap bunga
    │   └── WarmFooter.tsx            # Footer ucapan terima kasih hangat & doa baik
    └── styles/
        ├── main.css                  # Pengimpor terpusat seluruh modul CSS
        ├── _tokens.css               # Definisi custom properties var(--color-*)
        ├── _base.css                 # Reset modern, typography serif/sans, prefers-reduced-motion
        ├── _navbar.css               # Gaya BEM .navbar-center (Flexbox 1D)
        ├── _grid-catalog.css         # Gaya BEM .flower-grid-2d (CSS Grid 2D Baris & Kolom)
        ├── _cards.css                # Gaya BEM .flower-card (GPU transform & opacity)
        └── _utilities.css            # Garis hias botani, modal dialog, story quote
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. **Jalankan Development Server**:
   ```bash
   npm run dev
   ```
   Buka browser di `http://localhost:5173`.

2. **Build Versi Produksi**:
   ```bash
   npm run build
   ```

3. **Pratinjau Hasil Build**:
   ```bash
   npm run preview
   ```

