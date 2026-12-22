# Referensi Desain & UI/UX Website

Dokumen ini menjadi acuan visual utama untuk membangun landing page portofolio **Azira Faradina** agar selaras dengan seluruh aset yang sudah ada dan tetap profesional.

---

## 1. Vibe & Karakter Visual
- **Gaya Desain:** *Soft Anime Forest Editorial* — perpaduan tata letak editorial modern yang bersih dan profesional dengan atmosfer hutan anime yang lembut (nuansa *misty woodland / storybook calm* ala ilustrasi Ghibli yang disederhanakan).
- **Mode Warna:** *Mid-tone Soft Sage* — **tidak terlalu terang** (hindari putih menyilaukan) dan **tidak terlalu gelap** (bukan *dark mode* pekat). Semua warna dibuat *muted*, hangat, dan nyaman di mata (*tidak nyegrak*).
- **Kesan Pertama yang Diinginkan:** Tenang, ramah, kreatif, berkarakter personal lewat ilustrasi stiker yang sudah disiapkan, tetapi tetap meyakinkan sebagai portofolio **AI Engineer**.
- **Background Hutan (Subtle):** Latar belakang berlapis siluet hutan/pegunungan berkabut (*misty pines & foliage*), berkas cahaya matahari lembut (*soft dappled light*), dan tekstur *grain* tipis dengan kontras rendah agar teks dan kartu tetap mudah dibaca serta terlihat profesional.
- **Hal yang TIDAK Diinginkan:**
  - Warna neon, saturasi tinggi, atau gradien mencolok
  - Ornamen anime berlebihan yang mengaburkan fokus utama (profil, pengalaman, dan project)
  - Animasi berat yang mengganggu pembacaan

---

## 2. Website / Link Referensi
| No | Link / Nama Web | Bagian yang Disukai | Yang Tidak Disukai / Mau Diubah |
|----|-----------------|---------------------|---------------------------------|
| 1  | [Opsional — isi jika ada] | [...] | [...] |

---

## 3. Palet Warna (Soft Mid-Tone Misty Forest)
Palet dipilih langsung agar harmonis dengan warna pada **foto profil** (hijab *soft blush*, kacamata *gold-trimmed*, baju hitam arang) dan **seluruh stiker aset** (hijau matcha/sage, kuning mentega lembut, pink pastel, cokelat hangat).

| Peran | Nama Warna | Hex | Penggunaan |
|-------|------------|-----|------------|
| **Background utama** | Misty Sage Canvas | `#D8E0D4` | Latar halaman utama (mid-tone sejuk, lembut, tidak silau) |
| **Background sekunder / section** | Soft Lichen Mist | `#CBD5C5` | Variasi halus antar-section & lapisan kabut hutan |
| **Surface / Card** | Warm Oat Cream | `#F0EEE6` | Kartu project, timeline, info skill, & *frame* foto profil (menyatu lembut dengan background putih foto) |
| **Surface subtle / chip** | Pale Moss | `#E5EAE0` | Tag tech stack, badge kategori, pill nav |
| **Text utama** | Deep Pine Charcoal | `#2B3329` | Heading & teks utama (kontras nyaman, tidak hitam pekat) |
| **Text sekunder** | Muted Forest Slate | `#515C4D` | Deskripsi, metadata, caption, tanggal |
| **Accent utama** | Matcha Sage | `#6F8756` | Tombol utama, highlight aktif, aksen hutan (selaras dengan `frog.png` & `alien.png`) |
| **Accent utama (hover)** | Deep Moss | `#576C42` | State hover tombol & link penting |
| **Accent hangat (highlight kecil)** | Soft Butter Gold | `#D8B85A` | Aksen bintang, garis bawah tipis, status badge (selaras dengan `sparkles.png` & `bee.png`) |
| **Accent pastel (sekunder)** | Dusty Blush | `#D8AEAA` | Detail mungil seperti dekorasi sudut frame/dot (selaras dengan `bunny.png` & warna hijab `profil.JPEG`) |
| **Border / Divider** | Soft Bark Taupe | `#B7BEB0` | Garis pemisah tipis & outline kartu |
| **Silhouette hutan (bg)** | Hazy Pine / Fog Green | `#BCC7B6` / `#AAB8A4` / `#95A58E` | Lapisan siluet pohon hutan dari jauh ke dekat (opasitas rendah) |

---

## 4. Tipografi
Perpaduan hangat bergaya editorial-storybook namun tetap modern, bersih, dan profesional:
- **Font Heading:** `Fraunces` (soft serif dengan karakter hangat & editorial) *atau alternatif bersih* `Plus Jakarta Sans` (weight 600–700).
- **Font Body & UI:** `Plus Jakarta Sans` (rapi, ringan, sangat terbaca untuk deskripsi & UI).
- **Font Monospace (tag, periode, metrik):** `JetBrains Mono` (sentuhan teknis halus yang menegaskan identitas AI Engineer).

---

## 5. Struktur Halaman & Section (Single-Page Landing Page)
Dirancang sebagai **single-page landing page** yang mengalir mulus:

- [x] **Navbar:** Floating pill transparan lembut (*soft frosted cream-sage* dengan border tipis) berisi ikon bunga (`icon.png`) + nama **Azira**, link section (`About`, `Projects`, `Experience`, `Skills`, `Contact`), dan tombol download CV.
- [x] **Hero Section:**
  - Kiri: sapaan kecil, nama **Azira Faradina**, role **AI Engineer**, tagline *"AI Engineer who loves building intelligent solutions"*, status *Available for Internship*, tombol CTA (`View Projects` & `Contact Me` / `Download CV`).
  - Kanan: **Frame khusus foto profil** (`/profil.JPEG`) berbentuk *soft arch* atau *rounded polaroid card* berlatar `#F0EEE6` dengan double border tipis sage/taupe, bayangan halus, serta aksen stiker kecil yang tidak menutupi wajah (`sparkles.png` di sudut atas dan sentuhan kecil di sudut bawah).
  - Latar belakang: siluet hutan anime berlapis (*subtle misty trees* + cahaya lembut).
- [x] **About / Ringkasan:** Bio singkat dari `profile-data.md` dalam kartu `#F0EEE6` dengan aksen *highlight* ringkas (Kampus, GPA `3.82`, Fokus AI/ML, Domisili Samarinda) + stiker `frog.png` mungil sebagai teman duduk di tepi kartu.
- [x] **Projects / Karya:** Grid kartu bersih (2 project utama: *Apotek Afhiat Farma* & *KarirMatch*) dengan badge kategori, tech stack pill, tautan Demo/Repo, dan **modal/drawer detail project** (menampilkan Masalah, Solusi, Detail Teknis, Hasil). Aksen kecil `alien.png` di sekitar header section atau empty/coming-soon card.
- [x] **Experience & Education:** Timeline vertikal bersih beraksen garis moss tipis (*AI Engineer Cohort — Asah led by Dicoding* & *Universitas Mulawarman*).
- [x] **Skills & Tech Stack:** Kartu kategori terstruktur (*AI & ML*, *Programming & Backend*, *Data & Document AI*, *Core Competencies*) dengan chip lembut.
- [x] **Certifications, Awards & Languages:** Grid ringkas 2 kolom untuk 5 sertifikasi, 3 penghargaan, dan bahasa (*Indonesian Native*, *English C1*).
- [x] **Contact / Footer:** Ajakan kolaborasi/magang, tombol copy-to-clipboard email (`azirafrdina@gmail.com`), tautan GitHub & LinkedIn, ditemani `bunny.png` yang sedang tidur manis di atas divider footer dan `bee.png` melayang sangat halus di dekat header/CTA kontak.

---

## 6. Inventaris & Rencana Penempatan Aset
Berikut seluruh aset yang sudah ada di proyek dan cara memanfaatkannya agar tetap harmonis dan profesional:

| File Aset | Ukuran & Mode | Karakter Visual | Rencana Penempatan di Web |
|-----------|---------------|-----------------|---------------------------|
| `frontend/src/assets/icon.png` | 360×360, RGB | Bunga daisy putih bertengah kuning mentega lembut dengan 2 daun hijau sage & outline cokelat hangat | **Favicon web** (disalin versi transparannya ke `frontend/public/`), **logo kecil di Navbar** di samping nama *Azira*, serta pemisah dekoratif kecil di footer |
| `frontend/public/profil.JPEG` | 1728×2302 (3:4), RGB | Foto portrait formal ramah, hijab *soft blush*, kacamata *gold-trimmed*, baju hitam, background putih polos | **Hero Portrait Frame** (rasio `3/4` atau `4/5`, `object-cover object-top` di dalam bingkai *soft arch* / *rounded polaroid* `#F0EEE6` agar background putihnya terlihat alami) |
| `frontend/src/assets/sparkles.png` | 675×1200, RGB | 3 bintang 4-sudut cat tangan warna kuning mentega lembut | Aksen kecil di sudut luar **frame foto profil** atau di dekat judul Hero (berkilau/pulse sangat halus) |
| `frontend/src/assets/bunny.png` | 480×480, RGB | Kelinci *pixel art* sedang tidur, putih & pink pastel beroutline cokelat mauve | Duduk manis di **atas divider Footer / Contact card** atau sudut kartu *About* |
| `frontend/src/assets/bee.png` | 688×769, RGB | Lebah crayon pastel kuning lembut, garis cokelat, sayap biru muda | Elemen melayang pelan (*gentle float*) berukuran kecil di area **Hero** atau **Contact**, seolah menyusuri suasana hutan |
| `frontend/src/assets/alien.png` | 481×609, RGB | Karakter hijau matcha/lime beroutline cokelat hangat dengan mata berkilau | Maskot kecil di header/kartu **"More projects coming soon"** atau section **Skills / AI & ML** |
| `frontend/src/assets/frog.png` | 277×364, RGB | Katak bergaya *embroidered patch* hijau sage dengan pipi krem | Aksen kecil di tepi kartu **About** atau di samping badge lokasi/ketersediaan |

> [!NOTE]
> **Catatan Teknis Aset (Penting sebelum implementasi):**
> Keenam file `.png` di `frontend/src/assets/` saat ini berformat **RGB tanpa background transparan** (memiliki latar putih / putih keabuan tipis, dan `sparkles.png` memiliki garis tipis abu-abu di tepi paling bawah).
> Saat implementasi nanti, sebaiknya background putihnya **dihapus/dijadikan transparan (RGBA PNG)** menggunakan *flood-fill* dari tepi luar agar bagian dalam yang berwarna putih (seperti kelopak bunga pada `icon.png`, kelinci `bunny.png`, dan pipi `frog.png`) tetap utuh, serta tepi bawah `sparkles.png` di-*crop*. Untuk favicon, salin versi transparan `icon.png` ke `frontend/public/` dan arahkan `<link rel="icon">` di `frontend/index.html`.

---

## 7. Animasi & Interaksi (Subtle & Ringan)
- **Level Animasi:** Minimalis halus — cukup memberi rasa "hidup" tanpa terasa ramai atau lambat.
- **Library Pilihan:** CSS animations/transitions + `IntersectionObserver` ringan (atau Framer Motion jika diinginkan nanti).
- **Efek Spesifik yang Direncanakan:**
  - *Fade + gentle slide-up* saat tiap section masuk ke layar (*scroll reveal*)
  - *Gentle ambient drift* yang sangat lambat untuk `bee.png` (naik-turun halus), `sparkles.png` (skala/opasitas lembut), dan partikel cahaya hutan kecil (*subtle fireflies / pollen specks*)
  - *Hover lift* tipis pada kartu project, chip skill, dan tombol CTA (tanpa efek berlebihan)
  - Smooth scroll navigasi & transisi halus saat membuka/menutup modal detail project
  - Menghormati `prefers-reduced-motion` untuk aksesibilitas

---

## 8. Bahasa & Responsivitas
- **Bahasa UI:** Disarankan **English** agar konsisten dengan isi `docs/profile-data.md` (bio, pengalaman, project, skill) dan CV ATS; ubah ke ID atau toggle ID ↔ EN jika diinginkan nanti.
- **Prioritas Layar:** Responsif penuh untuk desktop, tablet, dan mobile (di mobile, frame foto profil berada rapi di bawah/atas teks Hero, dan stiker dekoratif otomatis diperkecil atau disembunyikan sebagian agar layar tidak penuh).

---

## 9. Checklist Aset
- [x] Foto profil (`frontend/public/profil.JPEG`)
- [x] Ikon / logo & favicon web (`frontend/src/assets/icon.png`)
- [x] Aset stiker dekoratif (`sparkles.png`, `bunny.png`, `bee.png`, `alien.png`, `frog.png` di `frontend/src/assets/`)
- [x] **Opsional:** Hapus background putih (*flood-fill*) pada 6 file PNG & rapikan crop `sparkles.png`, serta salin versi transparan `icon.png` ke `frontend/public/` sebagai favicon
- [x] File CV PDF publik — salin `docs/CV_ATS_Azira_Faradina.pdf` ke `frontend/public/CV_ATS_Azira_Faradina.pdf` agar tombol download CV aktif
- [x] Thumbnail / screenshot project (`frontend/src/assets/Apotek.png` & `frontend/src/assets/KarirMatch.png`)
