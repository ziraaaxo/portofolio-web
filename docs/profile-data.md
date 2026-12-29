# Data Portofolio

> **Petunjuk pengisian:**
> - Isi bagian di bawah ini selengkap dan sejujur mungkin. Hapus tanda `[...]` setelah diisi.
> - Bagian yang tidak relevan boleh dihapus atau diberi keterangan `-`.

---

## 1. Identitas & Ringkasan Profil
- **Nama Lengkap:** Azira Faradina
- **Nama Panggilan / Brand:** Azira
- **Role / Headline Utama:** AI Engineer
- **Tagline Singkat (Hero):** AI Engineer who loves building intelligent solutions
- **Domisili:** Samarinda, Kalimantan Timur, Indonesia
- **Status Ketersediaan:** Magang
- **Foto Profil:** `frontend/public/profil.JPG`
- **File CV (PDF):** `/CV_ATS_Azira_Faradina.pdf`

### Tentang Saya (About Me)
Informatics undergraduate at Universitas Mulawarman specializing in Artificial Intelligence, Machine Learning, and AI Engineering. Experienced in Python, C++, demand forecasting, Retrieval-Augmented Generation (RAG), and REST API integration through the Asah led by Dicoding program. Focused on developing, evaluating, and deploying practical AI systems that solve real-world problems.

---

## 2. Kontak & Media Sosial
- **Email:** azirafrdina@gmail.com
- **GitHub:** https://github.com/ziraaaxo
- **LinkedIn:** https://linkedin.com/in/azira-faradina-47078b42b
- **Instagram / X / lainnya:** @azirabfr (Instagram)
- **Nomor WA / Telepon (opsional — hati-hati jika publik):** [Opsional / kosongkan]
- **Website lama / Blog (opsional):** [Opsional]

---

## 3. Pendidikan
### Universitas Mulawarman
- **Jurusan & Jenjang:** Bachelor's Degree in Informatics (Major: Informatics)
- **Periode:** Jul 2024 – Dec 2028 (Expected)
- **Lokasi:** Samarinda, East Kalimantan, Indonesia
- **IPK (opsional):** 3.82 / 4.00
- **Highlight / Mata kuliah relevan / Tugas akhir:** [Isi singkat]

---

## 4. Pengalaman Kerja / Magang / Organisasi / Pelatihan
### AI Engineer Cohort — Asah led by Dicoding
- **Periode:** Aug 2026 – Jan 2027
- **Lokasi / Tipe:** Samarinda, East Kalimantan, Indonesia
- **Ringkasan Tanggung Jawab & Pencapaian:**
  - Completed structured training in Python, Artificial Intelligence, Machine Learning, Deep Learning, and software development.
  - Led a six-member capstone team (A26-CS205) to deliver an AI-powered pharmacy inventory and procurement web application.
  - Owned core AI Engineering tasks: data preprocessing, forecasting model development/evaluation, RAG chatbot, and FastAPI deployment.
  - Supported cross-team integration and end-to-end verification across React/Vite, Express/TiDB, and cloud-hosted AI services.

---

## 5. Project Unggulan
### 1. Apotek Afhiat Farma – AI Inventory & Procurement System
- **Kategori:** Web App - AI/ML
- **Konteks:** Capstone Asah 2026 (Team A26-CS205)
- **Tahun / Periode:** Nov 2026 – Dec 2026
- **Status:** Selesai
- **Peran Saya:** Lead AI Engineer
- **Deskripsi Singkat (untuk kartu di web):** AI-powered pharmacy inventory and procurement web application developed for Capstone Asah 2026 (Team A26-CS205).
- **Detail Lengkap (untuk halaman detail project):**
  - **Masalah yang diselesaikan:** Pharmacy managers were still handling stock tracking manually.
  - **Demand Forecasting:** Normalized pharmacy data across 589 SKUs and built a segmented CatBoost pipeline with chronological splits, feature ablation (removing leakage/trend noise), and 14-day rolling calibration for H+1–H+3 restock advice (P50/P80 quantiles).
  - **Model Evaluation:** Evaluated Fast-Moving, Intermittent, and Zero-Sales segments using WAPE, MAE, RMSE, TVR, and Forecast Bias to reliably guide automated procurement recommendations.
  - **GenAI Chatbot:** Built a RAG assistant using a 694-document ChromaDB vectorstore and 4-intent classifier (83.53% 5-fold CV; 97.50% unseen test accuracy) for live stock/expiry checks and in-app guidance.
  - **OCR & Cloud APIs:** Deployed three FastAPI microservices on Modal (forecasting, RAG chatbot, and Tesseract OCR multi-item invoice scanning), integrated with a React/Vite (Vercel) frontend and Express/TiDB backend.
  - **Integration & QA:** Fixed frontend stock-in/stock-out date filters and validated real-time stock balance calculations end-to-end across stock-in, sales, and deletion reversal workflows.
- **Tech Stack:** CatBoost, ChromaDB, Tesseract OCR, FastAPI, Modal, React/Vite, Vercel, Express/TiDB
- **Link Demo:** https://fe-apotek-afhiat-farma.vercel.app
- **Link Repo:** https://github.com/A26-CS205/apotek-afhiat-farma (Private)
- **Gambar / Thumbnail:** [Misal: `/projects/project-1.png` atau kosongkan dulu]

### 2. KarirMatch
- **Kategori:** Web App
- **Tahun:** May 2026
- **Status:** Selesai
- **Peran Saya:** Backend Developer — built the database, connected backend routes to the frontend, and developed an admin dashboard with CRUD functionality.
- **Deskripsi Singkat:** A career-matching web application that helps high school students find suitable university majors and career paths based on their MBTI type and RIASEC interest assessment.
- **Detail Lengkap:**
  - **Masalah yang diselesaikan:** Many 11th and 12th-grade high school students lack a clear direction or picture of which university major to pursue.
  - **Solusi & fitur utama:** Students enter their personal information and MBTI type, then complete a RIASEC interest and aptitude test. The website calculates scores and compatibility based on their inputs to suggest university majors and career prospects aligned with both their MBTI and interests.
  - **Tantangan teknis & cara mengatasinya:** Aligning two different assessment inputs (MBTI and RIASEC) inside a consistent database structure while keeping score calculation, PHP routing to the frontend, and admin CRUD operations reliable. Handled by organizing relational data clearly and building straightforward backend routes and CRUD flows for managing records and recommendations.
  - **Hasil / dampak:** Delivered a web platform that displays each student's MBTI type, primary RIASEC interest profile, and tailored recommendations for university majors and career prospects. Student data is saved so users can return and access their results later.
- **Tech Stack:** HTML, CSS, Tailwind CSS, Bootstrap, PHP
- **Link Demo:** -
- **Link Repo:** -
- **Gambar / Thumbnail:** [Misal: `/projects/project-2.png` atau kosongkan dulu]

---

## 6. Skills & Tech Stack
- **AI & Machine Learning:** Demand Forecasting (CatBoost, LightGBM), Deep Learning, RAG, Prompt Engineering, WAPE / MAE / RMSE / TVR
- **Programming & Backend:** Python, C++, FastAPI, REST APIs, Modal, Git & GitHub, Pytest, Vercel
- **Data & Document AI:** Data Preprocessing & Validation, Feature Engineering, Pandas, ChromaDB, Tesseract OCR
- **Core Competencies (Soft Skills):** Problem Solving, Analytical Thinking, Cross-Functional Collaboration, Technical Documentation

---

## 7. Sertifikasi, Penghargaan & Publikasi (Opsional)
### Certifications
- Belajar Machine Learning untuk Pemula — https://www.dicoding.com/certificates/L4PQW9GQ4PO1
- Belajar Fundamental Generative AI — https://www.dicoding.com/certificates/KEXLMQ08YZG2
- Belajar Fundamental Deep Learning — https://www.dicoding.com/certificates/6RPNO7WV4X2M
- Belajar Dasar AI — https://www.dicoding.com/certificates/72ZDMJ87JZYW
- Memulai Pemrograman dengan Python — https://www.dicoding.com/certificates/MRZMVWQL3ZYQ

### Honors & Awards
- German Summer Youth Course Scholarship Recipient
- 1st Place – East Kalimantan Provincial German Language Olympiad 2023 (A2 Level)
- 2nd Place – English Speech Competition

---

## 8. Bahasa yang Dikuasai
- **Indonesian:** Native
- **English:** C1
- **German:** B1

---

## 9. Info Tambahan (Opsional)
- **Preferensi kerja (remote / onsite / relokasi):** [Isi sesuai preferensi]
- **Jenis proyek atau posisi yang paling diminati:** Machine Learning / AI Engineer
- **Hobi / minat di luar ngoding (opsional):** Cloud Computing (Interest)
