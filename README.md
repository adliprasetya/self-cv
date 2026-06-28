# CV Web - Neo Brutalism

Portfolio / CV website dengan gaya desain **Neo Brutalism** — bold, chunky, kontras tinggi. Dibangun dengan React + Vite.

## Tech Stack

- React 19
- Vite 8
- CSS Modules
- Space Grotesk (Google Fonts)

## Struktur

```
src/
├── data/cvData.js              # Data CV terpusat
├── components/
│   ├── Hero.jsx                # Hero + floating shapes parallax
│   ├── About.jsx               # Bio + repel blocks interaktif
│   ├── Experience.jsx          # Timeline + pulse dots
│   ├── Education.jsx           # Grid + diagonal stripe overlay
│   ├── Skills.jsx              # Progress bar + equalizer interaktif
│   └── Contact.jsx             # Form + radial spotlight
└── styles/
    └── *.module.css            # CSS Modules per komponen
```

## Fitur

- **Neo Brutalism**: border hitam 3px, shadow offset 5px, warna aksen kuning/merah/biru
- **Interaktif**: tiap section punya animasi background berbeda reaktif terhadap cursor
- **Responsive**: mobile-first dengan breakpoint 768px
- **Data terpusat**: edit `src/data/cvData.js` untuk ubah konten

## Menjalankan

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
