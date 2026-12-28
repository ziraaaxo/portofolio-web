# Panduan Lengkap Proyek Porto-React

Dokumen ini menjelaskan keseluruhan proyek **website portofolio Azira Faradina** secara teknis, dengan fokus pada **cara kerja tech stack** dan **penjelasan sintaks kode** yang benar-benar digunakan di dalam proyek ini.

---

## 1. Gambaran Umum Proyek

**Porto-React** adalah website portofolio pribadi *single-page* (satu halaman panjang yang dibagi per section: Hero, About, Projects, Experience, Skills, dan Contact) bertema *Soft Misty Forest Editorial*.

### Alur besar saat user membuka website:
1. Browser memuat `frontend/index.html` (di dalamnya ada `<div id="root"></div>`, favicon `/favicon.png`, font Google, dan `<script type="module" src="/src/main.jsx"></script>`).
2. `src/main.jsx` mengambil elemen `#root` lalu merender komponen `<App />` di dalam `<StrictMode>`.
3. `src/App.jsx` menyusun semua section (`ForestBackground`, `Navbar`, `Hero`, `About`, `Projects`, `Experience`, `Skills`, `Contact`).
4. Semua teks, daftar project, pengalaman, skill, sertifikasi, dan link diambil dari **satu file data terpusat**: `src/data/portfolio.js`.
5. Saat halaman di-scroll atau tombol diklik (buka modal *Case study*, menu mobile, salin email), **React Hooks** dan **Web API browser** mengatur perubahan tampilan secara dinamis tanpa reload halaman.

---

## 2. Tech Stack yang Digunakan

| Teknologi | Versi (`package.json`) | Fungsi dalam Proyek | Kenapa Dipilih |
|-----------|------------------------|---------------------|----------------|
| **React** | `^19.3.1` | Membangun UI berbasis komponen & mengatur state interaktif | Kode modular, mudah dirawat, dan standar industri frontend |
| **React DOM** | `^19.3.1` | Menghubungkan komponen React ke DOM browser (`createRoot`) | Wajib untuk menjalankan React di browser |
| **Vite** | `^8.4.5` | Dev server cepat (HMR) & bundler build produksi (`dist/`) | Jauh lebih cepat dan ringan dibanding bundler lama |
| **`@vitejs/plugin-react`** | `^6.3.1` | Mengaktifkan kompilasi JSX & Fast Refresh di Vite | Agar file `.jsx` bisa langsung diproses dan di-update instan |
| **Vanilla CSS** | CSS3 | Styling, layout (Grid/Flexbox), animasi, dan design tokens | Tidak perlu dependency tambahan; kontrol desain penuh |
| **JavaScript (ES Modules)** | ES6+ | Logika komponen, data, event handler, dan interaksi browser | `"type": "module"` di `package.json` |
| **oxlint** | `^1.98.0` | Linter untuk mendeteksi bug/peringatan sintaks & aturan React | Sangat cepat mengecek seluruh file `.js`/`.jsx` |
| **Web APIs (bawaan browser)** | Native | `IntersectionObserver`, `navigator.clipboard`, `window` events | Ringan tanpa install library animasi tambahan |

> Catatan: Proyek ini **tidak memakai backend/database** karena seluruh konten portofolio bersifat statis dan tidak memiliki form/chatbot server-side.

---

## 3. Cara Kerja Vite, `package.json`, dan Pengelolaan Aset

### A. `package.json`
```json
{
  "name": "frontend",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  }
}
```
- `"type": "module"`: mengaktifkan sintaks `import` / `export` (ES Modules) di proyek.
- `npm run dev`: menjalankan server lokal dengan **HMR (Hot Module Replacement)** — saat kode diedit, browser langsung memperbarui bagian yang berubah tanpa reload penuh.
- `npm run build`: mengompilasi semua file JSX, CSS, dan aset yang di-`import` menjadi file statis teroptimasi di folder `dist/`.
- `npm run preview`: menjalankan server lokal untuk menguji hasil folder `dist/` sebelum deploy.
- `npm run lint`: menjalankan `oxlint` untuk memeriksa error & peringatan kualitas kode.

### B. `vite.config.js`
```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
})
```
`defineConfig` memberi konfigurasi ke Vite; plugin `react()` membuat Vite mengerti sintaks JSX dan mendukung Fast Refresh.

### C. `src/main.jsx` (Entry Point)
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- `createRoot(document.getElementById('root'))`: mencari elemen `<div id="root">` di `index.html` sebagai tempat menempelkan aplikasi React.
- `.render(...)`: menampilkan komponen `<App />` ke dalam elemen tersebut.
- `<StrictMode>`: alat bantu saat development untuk mendeteksi potensi bug (misalnya efek samping yang tidak dibersihkan).

### D. Perbedaan `frontend/public/` vs `frontend/src/assets/`
Ini pertanyaan yang sangat sering keluar!

| Lokasi | Contoh File | Cara Pemanggilan | Cara Kerja saat Build |
|--------|-------------|------------------|-----------------------|
| `public/` | `profil.JPG`, `favicon.png`, `CV_ATS_Azira_Faradina.pdf` | Path string absolut: `'/profil.JPG'` | Disalin apa adanya ke `dist/` dengan nama tetap (cocok untuk PDF, favicon, atau file yang butuh URL tetap) |
| `src/assets/` | `icon.png`, `bee.png`, `Apotek.png`, `KarirMatch.png` | ES import: `import apotekImg from '../assets/Apotek.png'` | Diproses & di-bundle oleh Vite, nama file diberi *hash* (mis. `Apotek-n3mThYxs.png`) untuk *caching* browser & mencegah broken path |

---

## 4. Struktur Folder Proyek

```text
Porto-React/
├── AGENTS.md                 # Panduan proyek & konvensi
├── README.md                 # Dokumentasi umum proyek
├── docs/
│   ├── profile-data.md       # Sumber data mentah portofolio
│   ├── design-reference.md   # Palet warna, tipografi, & rencana aset
│   ├── penjelasan-project.md # Dokumen ini (bahan presentasi PKL)
│   └── CV_ATS_Azira_Faradina.pdf
└── frontend/
    ├── index.html            # Kerangka HTML utama
    ├── package.json          # Daftar dependency & npm scripts
    ├── vite.config.js        # Konfigurasi Vite
    ├── .oxlintrc.json        # Aturan linter oxlint
    ├── public/               # Aset statis langsung (URL tetap)
    └── src/
        ├── main.jsx          # Entry point React
        ├── App.jsx           # Susunan utama halaman
        ├── index.css         # Design tokens (:root), reset, button, card, reveal
        ├── App.css           # Styling spesifik tiap section & responsive media query
        ├── assets/           # Stiker PNG transparan & screenshot project
        ├── data/
        │   └── portfolio.js  # Single source of truth semua data web
        └── components/       # Semua komponen UI modular
            ├── ForestBackground.jsx
            ├── Navbar.jsx
            ├── Hero.jsx
            ├── About.jsx
            ├── SectionHeading.jsx
            ├── Projects.jsx
            ├── ProjectThumb.jsx
            ├── ProjectModal.jsx
            ├── Experience.jsx
            ├── Skills.jsx
            ├── Contact.jsx
            ├── Reveal.jsx
            ├── Icons.jsx
            └── socialIcons.js
```

---

## 5. Bedah Sintaks JavaScript (ES6+) yang Dipakai

### A. Named Export vs Default Export
- **Named export** (bisa banyak dalam satu file, wajib dipanggil dengan nama yang sama dalam `{}`):
  ```js
  // src/data/portfolio.js
  export const profile = { ... }
  export const projects = [ ... ]

  // cara import di komponen lain
  import { profile, projects } from '../data/portfolio'
  ```
- **Default export** (satu export utama per file, nama saat import bebas):
  ```jsx
  // src/components/Hero.jsx
  export default function Hero() { ... }

  // cara import di App.jsx
  import Hero from './components/Hero'
  ```

### B. Destructuring Props & Default Value
Contoh di `src/components/SectionHeading.jsx`:
```jsx
export default function SectionHeading({ eyebrow, title, description, children }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
      {children}
    </Reveal>
  )
}
```
- `{ eyebrow, title, ... }` adalah **object destructuring** — langsung mengambil properti dari objek `props` tanpa menulis `props.eyebrow`.
- `children` adalah prop khusus React berisi elemen JSX yang diselipkan di antara tag pembuka & penutup komponen.
- Di `Reveal.jsx`: `{ as: Tag = 'div', delay = 0, className = '', children, ...rest }`
  - `as: Tag = 'div'`: me-rename prop `as` menjadi `Tag` dengan nilai default `'div'`, sehingga komponen `<Reveal>` bisa dirender sebagai `<div>`, `<li>` (`as="li"`), atau `<article>` (`as="article"`).
  - `...rest`: **rest parameter** untuk menampung sisa prop agar bisa diteruskan ke elemen HTML.

### C. Spread Operator (`...`)
Contoh di `src/components/Icons.jsx`:
```jsx
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor' }

export function IconGithub(props) {
  return (
    <svg {...base} {...props}>
      <path d="..." />
    </svg>
  )
}
```
`{...base} {...props}` menyalin seluruh atribut dari objek `base`, lalu menimpanya jika ada atribut tambahan dari `props`. Ini menghindari penulisan atribut SVG berulang di 16+ komponen ikon.

### D. Array `.map()` & Atribut `key`
Contoh di `src/components/Skills.jsx`:
```jsx
{skills.map((group, i) => (
  <Reveal key={group.title} delay={i * 80} className="card skill">
    <span className="skill__index mono">{String(i + 1).padStart(2, '0')}</span>
    <h3 className="skill__title">{group.title}</h3>
  </Reveal>
))}
```
- `.map()` mengubah setiap item array menjadi elemen JSX baru.
- `key={group.title}` memberi identitas unik agar React tahu elemen mana yang berubah, ditambah, atau dihapus saat re-render (efisiensi Virtual DOM).
- `String(i + 1).padStart(2, '0')` mengubah angka `0, 1, 2, 3` menjadi `'01', '02', '03', '04'`.

### E. Conditional Rendering (`&&` dan Ternary `? :`)
- **`&&`** (tampilkan hanya jika kondisi benar), contoh di `Projects.jsx`:
  ```jsx
  {project.demo && (
    <a href={project.demo} target="_blank" rel="noreferrer">Live demo</a>
  )}
  ```
- **Ternary `? :`** (pilih antara A atau B), contoh di `Skills.jsx`:
  ```jsx
  {c.url ? (
    <a className="achievement__link" href={c.url} target="_blank" rel="noreferrer">
      <span>{c.title}</span>
      <IconExternal />
    </a>
  ) : (
    <span>{c.title}</span>
  )}
  ```
  Jika URL sertifikat diisi → dirender sebagai link `<a>`; jika kosong → dirender sebagai teks biasa `<span>`.

### F. Template Literal & Optional Chaining
- **Template literal** (backtick `` ` ``): menyisipkan variabel ke string, contoh di `Navbar.jsx`:
  ```jsx
  <a href={`#${link.id}`} className={active === link.id ? 'is-active' : ''}>
  ```
- **Optional chaining** (`?.`): memanggil properti/fungsi hanya jika nilainya tidak `null`/`undefined`, mencegah error runtime. Contoh di `ProjectModal.jsx`:
  ```js
  closeRef.current?.focus()
  previouslyFocused?.focus?.()
  ```

### G. `async / await` dan `try / catch`
Contoh di `src/components/Contact.jsx`:
```js
const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  } catch {
    window.location.href = `mailto:${contact.email}`
  }
}
```
- `navigator.clipboard.writeText()` mengembalikan **Promise** (asinkron), sehingga perlu `async` + `await`.
- `try / catch` menangani kasus bila browser menolak izin clipboard → otomatis *fallback* membuka aplikasi email (`mailto:`).

---

## 6. Bedah Sintaks React 19 & Hooks

### A. JSX
JSX terlihat seperti HTML di dalam JavaScript, tetapi dikompilasi menjadi pemanggilan JavaScript (`React.createElement` / runtime JSX). Perbedaan penting dari HTML biasa:
- `class` → `className` (karena `class` adalah kata kunci reserved di JS)
- Atribut multi-kata memakai *camelCase* (contoh: `strokeWidth`, `fetchPriority`, `onClick`)
- Fragment `<>...</>` di `App.jsx` dan `Contact.jsx`: membungkus beberapa elemen tanpa menambah `<div>` ekstra di DOM.
- Semua nilai JS di dalam JSX ditulis di dalam kurung kurawal `{...}`.

### B. `useState` — Menyimpan State yang Memicu Re-render
Contoh di seluruh proyek:
- `Projects.jsx`: `const [selected, setSelected] = useState(null)` — menyimpan project yang sedang dibuka di modal (`null` berarti modal tertutup).
- `Navbar.jsx`: `active` (section yang sedang aktif), `open` (menu mobile buka/tutup), `scrolled` (apakah halaman sudah di-scroll > 24px).
- `Contact.jsx`: `copied` (status ikon centang setelah menyalin email).
- **Lazy initializer** di `Reveal.jsx`:
  ```js
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))
  ```
  Fungsi `() => ...` hanya dijalankan **sekali** saat komponen pertama kali dibuat. Jika browser tidak mendukung `IntersectionObserver`, elemen langsung tampil (`true`) tanpa memanggil `setState` di dalam `useEffect`.

### C. `useEffect` — Sinkronisasi dengan Sistem di Luar React
`useEffect(callback, dependencies)` dipakai untuk efek samping seperti *event listener*, observer, dan modifikasi DOM.

1. **Dependency array `[]`** (jalan sekali saat komponen *mount*, cleanup saat *unmount*):
   ```js
   // Navbar.jsx
   useEffect(() => {
     const onScroll = () => setScrolled(window.scrollY > 24)
     onScroll()
     window.addEventListener('scroll', onScroll, { passive: true })
     return () => window.removeEventListener('scroll', onScroll) // cleanup!
   }, [])
   ```
   `{ passive: true }` memberi tahu browser bahwa handler ini tidak akan memanggil `preventDefault()`, sehingga scrolling tetap mulus.
   Fungsi `return () => ...` disebut **cleanup function** untuk mencegah *memory leak*.

2. **Dependency array `[open]`** (jalan ulang setiap `open` berubah):
   ```js
   // Navbar.jsx
   useEffect(() => {
     if (!open) return undefined
     const onKey = (e) => e.key === 'Escape' && setOpen(false)
     window.addEventListener('keydown', onKey)
     return () => window.removeEventListener('keydown', onKey)
   }, [open])
   ```

3. **Dependency array `[onClose]`** di `ProjectModal.jsx`: mengunci scroll body (`document.body.style.overflow = 'hidden'`), memfokuskan tombol Close, memasang handler `Escape` + `Tab`, lalu mengembalikan semuanya saat modal ditutup.

### D. `useRef` — Menyimpan Nilai/Elemen DOM Tanpa Memicu Re-render
- `Reveal.jsx`: `const ref = useRef(null)` → menunjuk ke elemen DOM untuk diamati `IntersectionObserver`.
- `ProjectModal.jsx`: `panelRef` (untuk mencari elemen *focusable* di dalam modal) dan `closeRef` (untuk memindahkan fokus ke tombol Close saat modal dibuka).
- `Contact.jsx`: `const timer = useRef(null)` → menyimpan ID `setTimeout` agar bisa dibatalkan dengan `clearTimeout(timer.current)` saat user mengklik ulang tombol atau komponen *unmount*.

### E. Dynamic Component Rendering (`socialIcons.js`)
```js
// src/components/socialIcons.js
import { IconGithub, IconInstagram, IconLinkedin } from './Icons'

export const socialIcons = {
  github: IconGithub,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
}
```
Di `Hero.jsx` dan `Contact.jsx`:
```jsx
const Icon = socialIcons[s.id]
return <Icon />
```
Karena komponen React disimpan dalam objek berdasarkan `id`, satu loop `.map()` bisa merender ikon berbeda-beda secara dinamis. **Catatan:** nama variabel wajib diawali huruf kapital (`Icon`) agar JSX mengenalinya sebagai komponen, bukan tag HTML.

### F. Menangani Event Klik Overlay Modal (`stopPropagation`)
Di `ProjectModal.jsx`:
```jsx
<div className="modal" role="presentation" onClick={onClose}>
  <div ref={panelRef} className="modal__panel" onClick={(e) => e.stopPropagation()}>
```
Klik di area gelap (`.modal`) akan menutup modal, sedangkan klik di dalam kartu modal (`.modal__panel`) memanggil `e.stopPropagation()` agar event klik tidak merambat (*bubbling*) ke parent dan tidak sengaja menutup modal.

### G. Pure Component & Konstanta di Luar Komponen
Di `Contact.jsx`:
```js
const YEAR = new Date().getFullYear()
```
Ditaruh di luar fungsi komponen `Contact()` karena `oxlint` / aturan React melarang pemanggilan fungsi tidak murni (*impure function* seperti `new Date()`) secara langsung saat render agar hasil render tetap konsisten.

---

## 7. Web APIs & Aksesibilitas (a11y)

### A. `IntersectionObserver` (Scroll Reveal & Scroll Spy)
Browser mengamati kapan elemen masuk/keluar *viewport* tanpa harus terus-menerus menghitung posisi di event `scroll`:
1. **`Reveal.jsx`** (*Scroll Reveal*):
   ```js
   const observer = new IntersectionObserver(
     ([entry]) => {
       if (entry.isIntersecting) {
         setVisible(true)
         observer.disconnect() // cukup sekali animasi
       }
     },
     { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
   )
   ```
   Saat 12% elemen terlihat, state `visible` menjadi `true` sehingga class `.is-visible` ditambahkan (transisi `opacity` & `transform` berjalan).
2. **`Navbar.jsx`** (*Scroll Spy*):
   Mengamati seluruh `<section>` dengan `rootMargin: '-45% 0px -50% 0px'` sehingga link navbar yang menyorot area tengah layar otomatis mendapat class `.is-active` dan `aria-current="true"`.

### B. Aksesibilitas (Keyboard & Screen Reader)
- **`skip-link`**: tautan tersembunyi yang muncul saat user menekan `Tab` pertama kali agar bisa langsung melompat ke `#about`.
- **Atribut ARIA**:
  - `aria-hidden="true"` pada dekorasi (stiker PNG, hutan SVG, ikon SVG) agar screen reader tidak membaca elemen visual yang tidak penting.
  - `aria-expanded={open}` & `aria-controls="nav-menu"` pada tombol hamburger mobile.
  - `role="dialog"`, `aria-modal="true"`, dan `aria-labelledby={titleId}` pada `ProjectModal.jsx`.
  - `aria-live="polite"` pada `<span className="sr-only">` di `Contact.jsx` untuk mengumumkan `"Email address copied to clipboard"` ke pembaca layar.
- **Focus Trap di `ProjectModal.jsx`**:
  Saat tombol `Tab` atau `Shift+Tab` ditekan di dalam modal, `querySelectorAll` mengambil elemen pertama dan terakhir yang bisa difokuskan (`a[href], button:not([disabled]), ...`), lalu memutar fokus tetap di dalam modal (tidak lolos ke halaman belakang). Saat modal ditutup, fokus dikembalikan ke tombol *Case study* sebelumnya (`previouslyFocused?.focus?.()`).

---

## 8. Cara Kerja Styling: Vanilla CSS (`index.css` & `App.css`)

### A. Design Tokens (CSS Custom Properties)
Di `src/index.css`:
```css
:root {
  --bg: #d8e0d4;
  --surface: #f0eee6;
  --text: #2b3329;
  --accent: #6f8756;
  --gold: #d8b85a;
  --blush: #d8aeaa;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```
Nilai warna, font, radius, dan shadow disimpan di `:root` lalu dipanggil dengan `var(--nama-variabel)`. Keuntungannya: jika ingin mengubah tema warna seluruh website, cukup edit satu tempat.

### B. Sistem Layout Responsif
- **CSS Grid** (2 dimensi, baris & kolom): dipakai pada `.hero__grid`, `.about__grid`, `.projects__grid`, `.skills__grid`, `.achievements`, dan `.contact__socials`.
- **Flexbox** (1 dimensi): dipakai pada `.nav__inner`, `.hero__actions`, `.chip-list`, dan `.footer__inner`.
- **Auto-fit responsive grid** (di `.project__metrics`):
  ```css
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  ```
- **Fungsi ukuran dinamis**:
  - `clamp(min, ideal, max)` — mis. `font-size: clamp(2.7rem, 6.4vw, 4.6rem)` agar ukuran heading menyesuaikan lebar layar dengan mulus.
  - `min(100% - 40px, var(--container))` — menjaga lebar konten maksimal `1120px` sekaligus memberi jarak tepi di layar kecil.
- **Media queries**: penyesuaian bertahap pada breakpoint `960px` (tablet landscape), `820px` (navbar berubah jadi menu hamburger & project jadi 1 kolom), `640px` (mobile), dan `400px` (layar sangat sempit).

### C. Framing Gambar & Efek Visual
- **Bingkai foto profil *soft arch***:
  `border-radius: 50% 50% 26px 26px / 31% 31% 26px 26px;` (sintaks radius horizontal `/` vertikal) + `aspect-ratio: 3 / 4` + `object-fit: cover; object-position: center 30%;`.
- **Thumbnail project**: `aspect-ratio: 16 / 9` + `object-fit: cover; object-position: top center;` agar header dashboard tidak terpotong.
- **Navbar frosted glass**: `backdrop-filter: blur(14px) saturate(1.1);` dengan background semi-transparan `rgba(240, 238, 230, 0.55)`.
- **Efek hutan anime *subtle***: kombinasi `linear-gradient`, `radial-gradient`, `mask-image` (berkas cahaya matahari), `mix-blend-mode: multiply` (tekstur *grain* SVG *data URI*), dan animasi `@keyframes` (`rays-sway`, `mist-drift`, `firefly`, `float`, `bob`, `twinkle`).
- **Aksesibilitas animasi**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.001ms !important;
      transition-duration: 0.001ms !important;
    }
  }
  ```
  Jika pengguna mengaktifkan opsi kurangi gerakan di sistem operasinya, semua animasi otomatis dinonaktifkan.

---

## 9. Fitur Khusus: `ForestBackground.jsx` & Pemrosesan Aset

### A. Latar Hutan SVG Prosedural (`ForestBackground.jsx`)
Siluet pohon pinus **tidak memakai file gambar besar**, melainkan digenerate oleh kode JavaScript menjadi SVG `<path d="...">`:
- Fungsi `seeded(seed)` adalah **PRNG (Pseudo-Random Number Generator) deterministik** (algoritma *linear congruential generator*). Dipakai sebagai pengganti `Math.random()` supaya susunan pohon dan kunang-kunang **selalu konsisten** setiap kali halaman dimuat.
- Fungsi `pine(x, base, w, h)` menyusun koordinat titik segitiga bertingkat menjadi path SVG (`M... L... Z`).
- Fungsi `treeline(...)` menggambar kontur bukit dengan fungsi gelombang `Math.sin()` lalu menanam pohon pinus sepanjang lebar `1440px` untuk 3 lapisan (*far*, *mid*, *near*) guna menciptakan efek kedalaman (*parallax feel*).

### B. Pembersihan Background 6 Aset PNG (*Flood-Fill*)
Keenam stiker (`icon.png`, `sparkles.png`, `bunny.png`, `bee.png`, `alien.png`, `frog.png`) awalnya berformat **RGB berlatar putih**. Background-nya dihapus menggunakan teknik **flood-fill BFS dari tepi luar gambar** (bukan hapus semua warna putih global), sehingga bagian putih yang berada di dalam outline — seperti kelopak bunga `icon.png`, badan `bunny.png`, dan pipi `frog.png` — tetap utuh. Selain itu, tepi abu-abu di bawah `sparkles.png` di-*crop*, lalu `icon.png` dibuat versi persegi transparan sebagai `public/favicon.png`.

---

## 10. Linting & Kualitas Kode (`oxlint`)

Konfigurasi di `frontend/.oxlintrc.json`:
```json
{
  "plugins": ["react", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
Contoh 3 peringatan nyata yang pernah ditemukan `oxlint` dan cara memperbaikinya:
1. **`react/only-export-components`** pada `Icons.jsx` → objek konstanta `socialIcons` dipisahkan ke file baru `socialIcons.js` agar Fast Refresh tetap bekerja optimal.
2. **`react/set-state-in-effect`** pada `Reveal.jsx` → pengecekan `!('IntersectionObserver' in window)` dipindahkan dari `useEffect` ke lazy initializer `useState(() => ...)`.
3. **Aturan *purity*** pada `Contact.jsx` → `new Date().getFullYear()` dipindahkan keluar fungsi komponen menjadi konstanta `const YEAR = new Date().getFullYear()`.

Hasil akhir: `npm run lint` → **0 warnings, 0 errors**.

---

## 11. Kemungkinan Pertanyaan Pembimbing PKL & Contoh Jawaban

1. **Kenapa memilih React + Vite, bukan HTML/CSS biasa?**
   > Karena React membuat tampilan terpecah jadi komponen modular (`Hero`, `Projects`, `Skills`, dll.) dan data terpusat di `portfolio.js`, jadi sangat mudah dirawat atau diperbarui. Vite dipilih karena dev server-nya sangat cepat (HMR) dan build produksinya ringkas.

2. **Kenapa tidak pakai Tailwind CSS atau Framer Motion?**
   > Untuk landing page portofolio yang desainnya sangat spesifik (palet *misty forest*, frame arch, animasi halus), Vanilla CSS dengan custom properties (`:root`) dan `IntersectionObserver` bawaan browser sudah cukup, lebih ringan (tanpa extra dependency), dan memberi kontrol penuh pada tampilan.

3. **Apa bedanya `useState` dan `useRef`?**
   > `useState` menyimpan data yang **memicu render ulang UI** saat berubah (misal state `selected` untuk membuka modal). `useRef` menyimpan nilai atau referensi elemen DOM **tanpa memicu render ulang** (misal menyimpan elemen `panelRef` untuk focus trap atau ID `setTimeout`).

4. **Kenapa di dalam `useEffect` ada `return () => ...`?**
   > Itu adalah *cleanup function*. Fungsinya melepas *event listener* (`scroll`, `keydown`), menghentikan `IntersectionObserver`, atau mereset `document.body.style.overflow` saat komponen ditutup/di-unmount supaya tidak terjadi *memory leak* atau bug.

5. **Apa fungsi atribut `key` di dalam `.map()`?**
   > Membantu React membedakan setiap item dalam daftar secara unik sehingga proses pembaruan DOM lebih cepat dan akurat.

6. **Apa bedanya menyimpan gambar di `public/` dan `src/assets/`?**
   > File di `public/` disalin langsung dengan URL tetap (dipakai untuk `profil.JPG`, `favicon.png`, dan file PDF CV). File di `src/assets/` di-`import` di JS sehingga diproses Vite dan diberi nama *hash* untuk *caching* dan keamanan path saat di-build.

7. **Bagaimana cara membuat halaman tetap rapi di HP, tablet, dan desktop?**
   > Menggunakan kombinasi CSS Grid, Flexbox, fungsi `clamp()` untuk ukuran fleksibel, `aspect-ratio` untuk gambar, serta 4 breakpoint `@media` (`960px`, `820px`, `640px`, `400px`) termasuk perubahan navbar menjadi menu hamburger di layar ≤ `820px`.

8. **Bagaimana cara kerja modal *Case study* agar tetap aksesibel?**
   > Modal menggunakan `role="dialog"` dan `aria-modal="true"`, bisa ditutup lewat tombol Close, klik overlay luar (menggunakan `e.stopPropagation()` di panel dalam), atau tombol `Escape`. Selain itu ada *focus trap* (`Tab`/`Shift+Tab`) dan pengembalian fokus ke tombol pemicu saat modal ditutup.

9. **Kenapa `ForestBackground.jsx` pakai fungsi `seeded()` bukan `Math.random()`?**
   > Supaya posisi pohon dan partikel cahaya selalu konsisten di setiap render/refresh dan bebas dari perilaku acak tak terkendali, sekaligus menjaga kode lebih mudah di-debug.

10. **Bagaimana cara memperbarui isi portofolio di kemudian hari?**
    > Cukup ubah objek data di `frontend/src/data/portfolio.js` (dan selaraskan dengan `docs/profile-data.md`). Semua section UI akan otomatis ikut berubah tanpa harus menyentuh kode komponen.

---

## Ringkasan Perintah Penting

```bash
cd frontend
npm install      # Menginstall seluruh dependencies di package.json
npm run dev      # Menjalankan dev server lokal (HMR)
npm run lint     # Mengecek kode dengan oxlint
npm run build    # Membuat build produksi di frontend/dist/
npm run preview  # Menjalankan preview dari hasil build dist/
```
