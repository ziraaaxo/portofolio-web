# Project Guidelines — Porto-React

File ini dibaca otomatis sebagai instruksi utama proyek (pengganti `CLAUDE.md` untuk Antigravity / agent lain yang mendukung `AGENTS.md`).

## 1. Gambaran Proyek
Website portofolio pribadi interaktif untuk menampilkan profil, pengalaman, project, skill, sertifikasi, dan kontak pemilik portofolio.

- **Referensi data pribadi:** [docs/profile-data.md](./docs/profile-data.md)
- **Referensi desain & UI/UX:** [docs/design-reference.md](./docs/design-reference.md)

## 2. Tech Stack
- **Frontend (`frontend/`):** React 19 + Vite 8 (JavaScript), linter `oxlint`
  - Styling: Vanilla CSS (`src/index.css` & `src/App.css`, design tokens via CSS custom properties)
  - Animasi / Ikon: CSS animations/transitions + `IntersectionObserver` (`Reveal.jsx`) & inline SVG icons (`src/components/Icons.jsx`)

## 3. Struktur Folder
```text
Porto-React/
├── AGENTS.md                 # Aturan proyek & konteks untuk AI agent
├── docs/
│   ├── profile-data.md       # Data pribadi & konten portofolio
│   └── design-reference.md   # Referensi visual, warna, font, layout
└── frontend/                 # React + Vite app
```

## 4. Konvensi Pengembangan
- **Bahasa konten website:** English
- **Bahasa komentar kode & commit:** English
- **Data dinamis / terpusat:** Simpan data statis portofolio (profile, projects, experience, skills) di satu sumber yang rapi agar mudah di-update.
- **Keamanan & Env Vars:**
  - Jangan hardcode API key atau kredensial di frontend.
  - Gunakan `.env.local` jika nanti diperlukan variabel environment (`VITE_*`), dan pastikan `.env*` masuk `.gitignore`.
- **Perintah penting (Frontend):**
  - `npm run dev` — jalankan dev server
  - `npm run build` — build produksi
  - `npm run lint` — cek lint dengan `oxlint`

## 5. Aturan Khusus Desain
- **Ikuti referensi desain** di `docs/design-reference.md` (jangan asal memakai warna default atau layout generik).
- **Responsif:** Wajib rapi di desktop, tablet, dan mobile.
- **Aset tambahan:** Letakkan screenshot referensi desain di `docs/assets/` (buat foldernya jika perlu), dan aset gambar publik (foto profil, thumbnail project) di `frontend/public/` atau `frontend/src/assets/`.
