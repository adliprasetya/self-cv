# Proposal Web CV – Neo Brutalism Style

## 1. Konsep
Membangun website CV/portfolio pribadi dengan gaya desain **Neo Brutalism** — aliran desain yang mengedepankan tampilan kasar, tebal, kontras tinggi, dan terkesan "mentah" namun tetap estetik dan modern.

## 2. Teknologi
| Stack | Keterangan |
|-------|-----------|
| **React 18** | Library UI utama |
| **Vite** | Bundler cepat untuk development |
| **CSS Modules** | Styling terisolasi per komponen |
| **Google Fonts** | Font *Space Grotesk* (bold, chunky) |

Tanpa framework CSS agar gaya brutalism bisa murni dari custom CSS.

## 3. Fitur
- Hero section dengan foto & tagline bold
- About section
- Pengalaman kerja (timeline style)
- Pendidikan
- Skills dengan progress bar chunky
- Contact section
- Fully responsive
- Animasi hover yang "keras" (scale + shadow)

## 4. Struktur Komponen
```
src/
├── App.jsx
├── main.jsx
├── components/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Experience.jsx
│   ├── Education.jsx
│   ├── Skills.jsx
│   └── Contact.jsx
├── data/
│   └── cvData.js
└── styles/
    ├── global.css
    ├── Hero.module.css
    ├── About.module.css
    ├── Experience.module.css
    ├── Education.module.css
    ├── Skills.module.css
    └── Contact.module.css
```

## 5. Palet Warna Neo Brutalism
- **Background:** Putih tulang (`#f5f0eb`) dan krem
- **Teks:** Hitam pekat (`#1a1a1a`)
- **Aksen:** Kuning neon (`#ffde00`), merah bata (`#e85d04`), biru laut (`#023e8a`)
- **Border:** Hitam tebal 3-4px `solid #1a1a1a`
- **Shadow:** Offset hitam tanpa blur (`4px 4px 0 #1a1a1a`)

## 6. Timeline
1. Inisialisasi project + struktur folder
2. Setup global CSS + tipografi
3. Data CV
4. Semua komponen section
5. Styling Neo Brutalism
6. Responsive
7. Final testing
