// Single source of truth for portfolio content (synced with docs/profile-data.md).
import apotekImg from '../assets/Apotek.png'
import karirMatchImg from '../assets/KarirMatch.png'

export const contact = {
  email: 'azirafrdina@gmail.com',
  socials: [
    { id: 'github', label: 'GitHub', handle: 'ziraaaxo', url: 'https://github.com/ziraaaxo' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Azira Faradina',
      url: 'https://linkedin.com/in/azira-faradina-47078b42b',
    },
    { id: 'instagram', label: 'Instagram', handle: '@azirabfr', url: 'https://instagram.com/azirabfr' },
  ],
}

export const certifications = [
  {
    title: 'Belajar Machine Learning untuk Pemula',
    url: 'https://www.dicoding.com/certificates/L4PQW9GQ4PO1',
  },
  {
    title: 'Belajar Fundamental Generative AI',
    url: 'https://www.dicoding.com/certificates/KEXLMQ08YZG2',
  },
  {
    title: 'Belajar Fundamental Deep Learning',
    url: 'https://www.dicoding.com/certificates/6RPNO7WV4X2M',
  },
  {
    title: 'Belajar Dasar AI',
    url: 'https://www.dicoding.com/certificates/72ZDMJ87JZYW',
  },
  {
    title: 'Memulai Pemrograman dengan Python',
    url: 'https://www.dicoding.com/certificates/MRZMVWQL3ZYQ',
  },
]

const sharedProfile = {
  name: 'Azira Faradina',
  nickname: 'Azira',
  role: 'AI Engineer',
  photo: '/profil.JPEG',
  cv: '/CV_ATS_Azira_Faradina.pdf',
}

export const translations = {
  en: {
    meta: {
      title: 'Azira Faradina — AI Engineer',
      description:
        'Azira Faradina — AI Engineer and Informatics student at Universitas Mulawarman who enjoys building practical, thoughtful AI systems.',
    },
    ui: {
      skipToContent: 'Skip to content',
      navAria: 'Main navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      cvShort: 'CV',
      downloadCv: 'Download CV',
      themeToDusk: 'Switch to dusk ambience',
      themeToMorning: 'Switch to morning ambience',
      themeDuskLabel: 'Dusk',
      themeMorningLabel: 'Morning',
      themeDuskTitle: 'Dusk ambience',
      themeMorningTitle: 'Morning ambience',
      sliderAria: 'Adjust time of day ambience',
      sliderAuto: 'Auto',
      sliderAutoTitle: 'Follow scroll automatically',
      sliderLockedTitle: 'Locked manually — click Auto to follow scroll',
      sliderMorning: 'AM',
      sliderDusk: 'PM',
      langSwitchAria: 'Switch language to Indonesian',
      langSwitchTitle: 'Bahasa Indonesia',
      scrollToAbout: 'Scroll to About section',
      close: 'Close',
      backToTop: 'Back to top ↑',
      resume: 'Resume',
      resumeMeta: 'PDF · ATS',
      copyEmail: 'Copy email address',
      emailCopied: 'Email copied',
      emailCopiedSr: 'Email address copied to clipboard',
      rolePrefix: 'Role:',
      liveDemo: 'Live demo',
      visitLiveDemo: 'Visit live demo',
      caseStudy: 'Case study',
      theProblem: 'The problem',
      techStack: 'Tech stack',
      modalFacts: {
        role: 'Role',
        period: 'Period',
        context: 'Context',
        status: 'Status',
      },
      privateFallback: "Live demo and source code aren't publicly available for this project.",
      dicodingCredential: 'Dicoding Credential',
      portraitAlt: 'Portrait of Azira Faradina',
      portraitSub: 'Informatics @ UNMUL',
    },
    navLinks: [
      { id: 'about', label: 'About' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'skills', label: 'Skills' },
      { id: 'contact', label: 'Contact' },
    ],
    profile: {
      ...sharedProfile,
      hello: "Hi, I'm",
      tagline: 'I love turning real-world problems into practical, intelligent solutions.',
      location: 'Samarinda, East Kalimantan, Indonesia',
      shortLocation: 'Samarinda, Indonesia',
      availability: 'Open to internship opportunities',
      ctaProjects: 'View Projects',
      aboutEyebrow: 'About me',
      aboutTitle: 'Curious mind, practical AI.',
      about:
        "I'm an Informatics undergraduate at Universitas Mulawarman focusing on Artificial Intelligence, Machine Learning, and AI Engineering. Through the Asah program led by Dicoding, I've gained hands-on experience in Python, C++, demand forecasting, Retrieval-Augmented Generation (RAG), and REST API integration. What excites me most is building, evaluating, and deploying practical AI systems that solve real-world problems.",
      interestsLabel: 'Interests',
      interests: ['Machine Learning', 'AI Engineering', 'Cloud Computing'],
    },
    highlights: [
      { label: 'University', value: 'Universitas Mulawarman' },
      { label: 'GPA', value: '3.82 / 4.00' },
      { label: 'Focus', value: 'AI & Machine Learning' },
      { label: 'Based in', value: 'Samarinda, ID' },
    ],
    projectsSection: {
      eyebrow: 'Selected work',
      title: "Projects I've brought to life.",
      description:
        'From demand forecasting and RAG assistants to career-matching tools — every project here started with a real problem worth solving.',
      soonEyebrow: 'In the works',
      soonTitle: 'More projects on the way',
      soonText:
        "I'm always tinkering with new ideas in machine learning and AI engineering. Have something interesting in mind? I'd love to collaborate.",
      soonCta: 'Say hello',
    },
    projects: [
      {
        id: 'apotek-afhiat-farma',
        title: 'Apotek Afhiat Farma',
        subtitle: 'AI Inventory & Procurement System',
        category: 'Web App · AI/ML',
        context: 'Capstone Asah 2026 · Team A26-CS205',
        period: 'Nov 2026 – Dec 2026',
        status: 'Completed',
        role: 'Lead AI Engineer',
        summary:
          'An AI-powered pharmacy inventory and procurement web app built with Team A26-CS205 for the Asah 2026 Capstone.',
        metrics: [
          { value: '589', label: 'SKUs forecasted' },
          { value: '694', label: 'RAG documents' },
          { value: '97.5%', label: 'Intent accuracy' },
          { value: '3', label: 'FastAPI services' },
        ],
        problem:
          'Pharmacy managers were still tracking stock by hand, with no digital workflow to monitor inventory or plan restocks.',
        details: [
          {
            title: 'Demand Forecasting',
            text: 'Cleaned and normalized pharmacy data across 589 SKUs, then built a segmented CatBoost pipeline using chronological splits, feature ablation to remove leakage and trend noise, and 14-day rolling calibration to generate H+1–H+3 restock recommendations (P50/P80 quantiles).',
          },
          {
            title: 'Model Evaluation',
            text: 'Evaluated Fast-Moving, Intermittent, and Zero-Sales segments across WAPE, MAE, RMSE, TVR, and Forecast Bias so automated procurement suggestions stay dependable.',
          },
          {
            title: 'GenAI Chatbot',
            text: 'Built a RAG assistant backed by a 694-document ChromaDB vectorstore and a 4-intent classifier (83.53% 5-fold CV; 97.50% unseen test accuracy) to help staff check live stock, track expiry dates, and navigate the app.',
          },
          {
            title: 'OCR & Cloud APIs',
            text: 'Deployed three FastAPI microservices on Modal — covering forecasting, the RAG chatbot, and Tesseract OCR multi-item invoice scanning — connected to a React/Vite frontend on Vercel and an Express/TiDB backend.',
          },
          {
            title: 'Integration & QA',
            text: 'Fixed frontend date filters for stock-in and stock-out logs, and verified real-time stock balance calculations end-to-end across restocking, sales, and deletion reversals.',
          },
        ],
        stack: ['CatBoost', 'ChromaDB', 'Tesseract OCR', 'FastAPI', 'Modal', 'React/Vite', 'Vercel', 'Express/TiDB'],
        demo: 'https://afhiat-farma-live-demo.vercel.app',
        repo: null,
        repoNote: 'Private repository',
        image: apotekImg,
        imageAlt: 'Apotek Afhiat Farma inventory and sales monitoring dashboard preview',
      },
      {
        id: 'karirmatch',
        title: 'KarirMatch',
        subtitle: 'MBTI & RIASEC Career Matching',
        category: 'Web App',
        context: 'Team project',
        period: 'May 2026',
        status: 'Completed',
        role: 'Backend Developer',
        roleDetail:
          'I designed and built the database, wired backend routes to the frontend, and created an admin dashboard with full CRUD support.',
        summary:
          'A career-matching web app that helps high school students explore university majors and career paths based on their MBTI type and RIASEC interest profile.',
        metrics: [
          { value: 'MBTI', label: 'Personality input' },
          { value: 'RIASEC', label: 'Interest test' },
          { value: 'CRUD', label: 'Admin dashboard' },
        ],
        problem:
          'Many 11th- and 12th-grade students struggle to figure out which university major truly fits them before graduation.',
        details: [
          {
            title: 'Solution & Key Features',
            text: 'Students fill in their profile and MBTI type, then take a RIASEC interest and aptitude assessment. From there, the app scores their responses and matches them with university majors and career paths that line up with both their personality and interests.',
          },
          {
            title: 'Technical Challenges',
            text: 'Bringing two separate assessment frameworks (MBTI and RIASEC) into one clean database schema — while keeping scoring, PHP routing, and admin CRUD operations dependable — took careful planning. I solved this with clear relational tables and straightforward backend routes for managing student records and recommendations.',
          },
          {
            title: 'Outcome',
            text: "Shipped a working web platform that shows each student's MBTI type, top RIASEC interests, and personalized major and career suggestions — with saved profiles so students can come back and review their results anytime.",
          },
        ],
        stack: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'PHP'],
        demo: null,
        repo: null,
        repoNote: 'Private repository',
        image: karirMatchImg,
        imageAlt: 'KarirMatch student profile and MBTI/RIASEC recommendation dashboard preview',
      },
    ],
    experienceSection: {
      eyebrow: 'Journey',
      title: 'Experience & education.',
    },
    experience: [
      {
        type: 'Training',
        title: 'AI Engineer Cohort',
        org: 'Asah led by Dicoding',
        period: 'Aug 2026 – Jan 2027',
        location: 'Samarinda, East Kalimantan, Indonesia',
        points: [
          'Completed intensive, structured training across Python, Artificial Intelligence, Machine Learning, Deep Learning, and software engineering fundamentals.',
          'Led a six-member capstone team (A26-CS205) to build and ship an AI-powered pharmacy inventory and procurement web app.',
          'Owned the core AI engineering work — covering data preprocessing, forecasting model training and evaluation, a RAG chatbot, and FastAPI deployment.',
          'Partnered across teams on integration and end-to-end testing between React/Vite, Express/TiDB, and cloud-hosted AI microservices.',
        ],
      },
      {
        type: 'Education',
        title: "Bachelor's Degree in Informatics",
        org: 'Universitas Mulawarman',
        period: 'Jul 2024 – Dec 2028 (Expected)',
        location: 'Samarinda, East Kalimantan, Indonesia',
        points: [
          'Current GPA: 3.82 / 4.00',
          'Focusing on Artificial Intelligence, Machine Learning, and AI Engineering.',
        ],
      },
    ],
    skillsSection: {
      eyebrow: 'How I build',
      title: 'Skills & tech stack.',
      description:
        "Instead of a plain list, here's how my tools connect — from raw data and documents, into AI models, out to deployed APIs.",
      stageLabels: {
        'data-ocr': { step: '01', flow: 'Input & Docs' },
        'ai-ml': { step: '02', flow: 'Model & Reasoning' },
        backend: { step: '03', flow: 'Ship & Scale' },
      },
      fieldNoteIdleKicker: 'Field note',
      fieldNoteIdleTitle: 'Hover or tap any skill above',
      fieldNoteIdleText:
        'See how each tool fits into my real projects — from cleaning 589 pharmacy SKUs to shipping FastAPI microservices on Modal.',
      certificationsTitle: 'Certifications',
      awardsTitle: 'Honors & Awards',
      languagesTitle: 'Languages',
    },
    skills: [
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        tagline: 'From forecasting pipelines to RAG assistants and rigorous evaluation.',
        items: [
          'Demand Forecasting',
          'CatBoost',
          'LightGBM',
          'Deep Learning',
          'RAG',
          'Prompt Engineering',
          'WAPE / MAE / RMSE / TVR',
        ],
      },
      {
        id: 'backend',
        title: 'Programming & Backend',
        tagline: 'Clean APIs, cloud deployment, and reliable everyday tooling.',
        items: ['Python', 'C++', 'FastAPI', 'REST APIs', 'Modal', 'Git & GitHub', 'Vercel'],
      },
      {
        id: 'data-ocr',
        title: 'Data & Document AI',
        tagline: 'Turning raw tables and scanned invoices into usable data.',
        items: [
          'Data Preprocessing & Validation',
          'Feature Engineering',
          'Pandas',
          'ChromaDB',
          'Tesseract OCR',
        ],
      },
      {
        id: 'core',
        title: 'Core Competencies',
        items: [
          'Problem Solving',
          'Analytical Thinking',
          'Cross-Functional Collaboration',
          'Technical Documentation',
        ],
      },
    ],
    skillNotes: {
      'Data Preprocessing & Validation':
        'Cleaned and normalized real-world pharmacy records across 589 SKUs before modeling.',
      'Feature Engineering':
        'Built chronological features and ran ablation to remove data leakage and trend noise.',
      Pandas: 'My everyday tool for exploring, cleaning, and reshaping tabular datasets.',
      ChromaDB: 'Powered a 694-document vectorstore for live stock checks and in-app guidance.',
      'Tesseract OCR': 'Extracted multi-item details from scanned pharmacy invoices automatically.',
      'Demand Forecasting':
        'Segmented Fast-Moving, Intermittent, and Zero-Sales SKUs for H+1–H+3 restock advice.',
      CatBoost: 'Trained calibrated gradient-boosting models producing P50/P80 restock quantiles.',
      LightGBM: 'Part of my gradient-boosting toolkit for fast experiments on tabular data.',
      'Deep Learning': 'Learned through structured coursework in the Asah led by Dicoding program.',
      RAG: 'Combined retrieval with a 4-intent classifier (97.50% unseen test accuracy) for grounded answers.',
      'Prompt Engineering':
        'Designing clear instructions so generative AI stays accurate, helpful, and focused.',
      'WAPE / MAE / RMSE / TVR':
        'Evaluation metrics I pair with Forecast Bias to measure model reliability across segments.',
      Python: 'My main language for machine learning, data pipelines, and backend microservices.',
      'C++': 'Core programming experience strengthening algorithmic and problem-solving fundamentals.',
      FastAPI: 'Built and served three AI microservices for forecasting, RAG chat, and OCR scanning.',
      'REST APIs': 'Connecting Python AI services cleanly with React/Vite frontends and web backends.',
      Modal: 'Hosted serverless FastAPI microservices so AI features run smoothly in the cloud.',
      'Git & GitHub': 'Version control and team collaboration across capstone and coursework projects.',
      Vercel: 'Deploying and previewing web frontends quickly and reliably.',
    },
    awards: [
      {
        title: 'German Summer Youth Course Scholarship Recipient',
        stamp: '✦',
        tag: 'Scholarship',
        tone: 'blush',
      },
      {
        title: '1st Place – East Kalimantan Provincial German Language Olympiad 2023 (A2 Level)',
        stamp: '1st',
        tag: 'Olympiad · 2023',
        tone: 'gold',
      },
      {
        title: '2nd Place – English Speech Competition',
        stamp: '2nd',
        tag: 'Speech',
        tone: 'accent',
      },
    ],
    languages: [
      { code: 'ID', name: 'Indonesian', level: 'Native', filled: 6 },
      { code: 'EN', name: 'English', level: 'C1', filled: 5 },
    ],
    contactSection: {
      eyebrow: 'Get in touch',
      title: "Let's build something thoughtful together.",
      text: "I'm currently looking for internship opportunities in machine learning and AI engineering. Whether you're reaching out about a role, a project idea, or just want to chat about AI, feel free to drop me a message anytime.",
      footerText: 'Crafted with care in',
    },
  },

  id: {
    meta: {
      title: 'Azira Faradina — AI Engineer',
      description:
        'Portofolio Azira Faradina — AI Engineer & mahasiswi Informatika Universitas Mulawarman yang fokus membangun solusi AI yang aplikatif dan berdampak nyata.',
    },
    ui: {
      skipToContent: 'Langsung ke isi halaman',
      navAria: 'Navigasi utama',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      cvShort: 'CV',
      downloadCv: 'Unduh CV',
      themeToDusk: 'Ubah ke nuansa senja',
      themeToMorning: 'Ubah ke nuansa pagi',
      themeDuskLabel: 'Senja',
      themeMorningLabel: 'Pagi',
      themeDuskTitle: 'Nuansa senja',
      themeMorningTitle: 'Nuansa pagi',
      sliderAria: 'Atur suasana pagi ke senja',
      sliderAuto: 'Auto',
      sliderAutoTitle: 'Ikuti scroll secara otomatis',
      sliderLockedTitle: 'Terkunci manual — klik Auto untuk ikut scroll',
      sliderMorning: 'Pagi',
      sliderDusk: 'Senja',
      langSwitchAria: 'Pilih bahasa',
      langSwitchTitle: 'English',
      scrollToAbout: 'Lihat bagian Tentang Saya',
      close: 'Tutup',
      backToTop: 'Kembali ke atas ↑',
      resume: 'CV / Resume',
      resumeMeta: 'PDF · ATS',
      copyEmail: 'Salin alamat email',
      emailCopied: 'Email tersalin',
      emailCopiedSr: 'Alamat email berhasil disalin',
      rolePrefix: 'Peran:',
      liveDemo: 'Live demo',
      visitLiveDemo: 'Coba live demo',
      caseStudy: 'Detail proyek',
      theProblem: 'Latar masalah',
      techStack: 'Tech stack',
      modalFacts: {
        role: 'Peran',
        period: 'Waktu',
        context: 'Konteks',
        status: 'Status',
      },
      privateFallback: 'Live demo dan kode sumber proyek ini bersifat tertutup.',
      dicodingCredential: 'Sertifikat Dicoding',
      portraitAlt: 'Foto Azira Faradina',
      portraitSub: 'Informatika @ UNMUL',
    },
    navLinks: [
      { id: 'about', label: 'Tentang' },
      { id: 'projects', label: 'Proyek' },
      { id: 'experience', label: 'Pengalaman' },
      { id: 'skills', label: 'Keahlian' },
      { id: 'contact', label: 'Kontak' },
    ],
    profile: {
      ...sharedProfile,
      hello: 'Halo, saya',
      tagline: 'Senang merancang solusi berbasis AI yang simpel, terukur, dan benar-benar terpakai.',
      location: 'Samarinda, Kalimantan Timur, Indonesia',
      shortLocation: 'Samarinda, Indonesia',
      availability: 'Terbuka untuk peluang magang',
      ctaProjects: 'Lihat Proyek',
      aboutEyebrow: 'Tentang saya',
      aboutTitle: 'Berangkat dari rasa penasaran, bermuara di solusi nyata.',
      about:
        'Saat ini saya menempuh studi S1 Informatika di Universitas Mulawarman dengan ketertarikan mendalam pada Artificial Intelligence, Machine Learning, dan AI Engineering. Selama mengikuti program Asah led by Dicoding, saya terbiasa mengolah data dan membangun sistem menggunakan Python, C++, demand forecasting, Retrieval-Augmented Generation (RAG), hingga integrasi REST API. Buat saya, bagian paling seru dari dunia AI adalah merancang model yang bukan cuma akurat di atas kertas, tapi juga bisa di-deploy dan membantu pekerjaan orang sehari-hari.',
      interestsLabel: 'Ketertarikan',
      interests: ['Machine Learning', 'AI Engineering', 'Cloud Computing'],
    },
    highlights: [
      { label: 'Kampus', value: 'Universitas Mulawarman' },
      { label: 'IPK', value: '3.82 / 4.00' },
      { label: 'Fokus Utama', value: 'AI & Machine Learning' },
      { label: 'Domisili', value: 'Samarinda, Kaltim' },
    ],
    projectsSection: {
      eyebrow: 'Karya pilihan',
      title: 'Beberapa hal yang pernah saya kerjakan.',
      description:
        'Dari sistem prediksi stok obat, asisten RAG, sampai platform rekomendasi jurusan — semuanya berawal dari masalah sehari-hari di lapangan.',
      soonEyebrow: 'Dalam pengembangan',
      soonTitle: 'Proyek berikutnya sedang dipersiapkan',
      soonText:
        'Saat ini saya terus mengeksplorasi dan mengembangkan proyek baru di bidang machine learning serta AI engineering. Terbuka untuk diskusi maupun peluang kolaborasi.',
      soonCta: 'Hubungi saya',
    },
    projects: [
      {
        id: 'apotek-afhiat-farma',
        title: 'Apotek Afhiat Farma',
        subtitle: 'Sistem Inventaris & Pengadaan Apotek Berbasis AI',
        category: 'Web App · AI/ML',
        context: 'Capstone Asah 2026 · Tim A26-CS205',
        period: 'Nov – Des 2026',
        status: 'Selesai',
        role: 'Lead AI Engineer',
        summary:
          'Aplikasi web pintar yang membantu apotek memantau stok obat, memprediksi kebutuhan restock, dan memindai faktur secara otomatis.',
        metrics: [
          { value: '589', label: 'SKU obat' },
          { value: '694', label: 'Dokumen RAG' },
          { value: '97.5%', label: 'Akurasi intent' },
          { value: '3', label: 'Layanan FastAPI' },
        ],
        problem:
          'Sebelumnya, pencatatan keluar-masuk stok masih dilakukan manual oleh pengelola apotek sehingga sulit memantau sisa persediaan dan menentukan kapan harus belanja ulang.',
        details: [
          {
            title: 'Prediksi Permintaan (Demand Forecasting)',
            text: 'Merapikan dan menormalisasi riwayat transaksi dari 589 SKU obat, lalu membangun pipeline CatBoost per segmen penjualan. Dilengkapi pembagian waktu kronologis, seleksi fitur agar bebas data leakage, serta kalibrasi bergulir 14 hari untuk memberi saran jumlah restock H+1–H+3 (estimasi P50/P80).',
          },
          {
            title: 'Evaluasi Model',
            text: 'Menguji performa prediksi pada kelompok barang Fast-Moving, Intermittent, dan Zero-Sales lewat metrik WAPE, MAE, RMSE, TVR, serta Forecast Bias supaya saran pengadaan tetap realistis di kondisi nyata.',
          },
          {
            title: 'Asisten Chatbot RAG',
            text: 'Merancang chatbot internal dengan basis pengetahuan 694 dokumen di ChromaDB serta pengklasifikasi 4 intent (akurasi 83,53% pada 5-fold CV dan 97,50% di data uji) agar staf bisa langsung menanyakan sisa stok, tanggal kedaluwarsa, maupun cara pakai fitur.',
          },
          {
            title: 'Pemindaian Faktur OCR & Cloud API',
            text: 'Menjalankan tiga layanan FastAPI terpisah di Modal untuk forecasting, chatbot RAG, dan pembacaan faktur multi-item berbasis Tesseract OCR — semuanya terhubung mulus ke frontend React/Vite (Vercel) serta backend Express/TiDB.',
          },
          {
            title: 'Integrasi & Pengujian Alur',
            text: 'Membenahi filter tanggal pada riwayat stok masuk/keluar di sisi tampilan sekaligus memastikan perhitungan saldo stok real-time tetap konsisten saat terjadi penambahan barang, penjualan, maupun pembatalan data.',
          },
        ],
        stack: ['CatBoost', 'ChromaDB', 'Tesseract OCR', 'FastAPI', 'Modal', 'React/Vite', 'Vercel', 'Express/TiDB'],
        demo: 'https://afhiat-farma-live-demo.vercel.app',
        repo: null,
        repoNote: 'Repositori tertutup',
        image: apotekImg,
        imageAlt: 'Tampilan dashboard pemantauan inventaris dan penjualan Apotek Afhiat Farma',
      },
      {
        id: 'karirmatch',
        title: 'KarirMatch',
        subtitle: 'Platform Rekomendasi Jurusan & Karier (MBTI + RIASEC)',
        category: 'Web App',
        context: 'Proyek tim',
        period: 'Mei 2026',
        status: 'Selesai',
        role: 'Backend Developer',
        roleDetail:
          'Di proyek ini saya memegang sisi backend: merancang skema database, menyambungkan rute ke antarmuka pengguna, serta membuat dashboard admin lengkap dengan fitur CRUD.',
        summary:
          'Platform web yang membantu siswa SMA mengenali jurusan kuliah dan arah karier yang cocok lewat kombinasi tipe kepribadian MBTI dan tes minat bakat RIASEC.',
        metrics: [
          { value: 'MBTI', label: 'Tipe kepribadian' },
          { value: 'RIASEC', label: 'Profil minat' },
          { value: 'CRUD', label: 'Panel admin' },
        ],
        problem:
          'Banyak siswa SMA kelas 11–12 masih meraba-raba dan belum punya gambaran jelas ingin memilih jurusan kuliah apa setelah lulus nanti.',
        details: [
          {
            title: 'Cara Kerja & Fitur Utama',
            text: 'Siswa cukup mengisi data diri, memasukkan tipe MBTI, lalu mengerjakan tes minat bakat RIASEC langsung di web. Sistem akan mengolah skor kecocokan mereka dan menyajikan daftar jurusan kuliah beserta prospek karier yang sejalan.',
          },
          {
            title: 'Tantangan di Sisi Teknis',
            text: 'Memadukan dua metode asesmen yang berbeda (MBTI dan RIASEC) ke dalam satu struktur database yang rapi, sambil memastikan perhitungan skor, alur routing PHP ke tampilan depan, dan pengelolaan data di panel admin berjalan tanpa bentrok.',
          },
          {
            title: 'Hasil Akhir',
            text: 'Melahirkan aplikasi web yang menampilkan rangkuman MBTI, profil minat RIASEC terkuat, serta rekomendasi jurusan dan karier yang relevan. Seluruh riwayat siswa tersimpan di database sehingga hasilnya bisa dibuka kembali kapan pun dibutuhkan.',
          },
        ],
        stack: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'PHP'],
        demo: null,
        repo: null,
        repoNote: 'Repositori tertutup',
        image: karirMatchImg,
        imageAlt: 'Tampilan dashboard profil siswa dan rekomendasi MBTI/RIASEC KarirMatch',
      },
    ],
    experienceSection: {
      eyebrow: 'Perjalanan',
      title: 'Pengalaman & pendidikan.',
    },
    experience: [
      {
        type: 'Program Intensif',
        title: 'AI Engineer Cohort',
        org: 'Asah led by Dicoding',
        period: 'Agu 2026 – Jan 2027',
        location: 'Samarinda, Kalimantan Timur, Indonesia',
        points: [
          'Mendalami kurikulum terstruktur seputar Python, Artificial Intelligence, Machine Learning, Deep Learning, hingga praktik pengembangan perangkat lunak.',
          'Dipercaya memimpin tim capstone beranggotakan enam orang (A26-CS205) dalam merancang dan merilis aplikasi web manajemen stok apotek berbasis AI.',
          'Mengerjakan langsung komponen utama AI di proyek tersebut — mulai dari pengolahan data, pemodelan forecasting, pembuatan chatbot RAG, sampai deployment dengan FastAPI.',
          'Bekerja sama lintas peran untuk menyatukan dan menguji alur aplikasi secara menyeluruh antara React/Vite, Express/TiDB, dan layanan AI di cloud.',
        ],
      },
      {
        type: 'Pendidikan',
        title: 'S1 Informatika',
        org: 'Universitas Mulawarman',
        period: 'Jul 2024 – Des 2028 (Target lulus)',
        location: 'Samarinda, Kalimantan Timur, Indonesia',
        points: [
          'IPK sementara: 3.82 / 4.00',
          'Mendalami peminatan Kecerdasan Buatan, Machine Learning, dan AI Engineering.',
        ],
      },
    ],
    skillsSection: {
      eyebrow: 'Alur kerja',
      title: 'Keahlian & tech stack.',
      description:
        'Gambaran singkat bagaimana teknologi yang saya pelajari saling menyambung — mulai dari merapikan data mentah, melatih model AI, hingga menyajikannya lewat API.',
      stageLabels: {
        'data-ocr': { step: '01', flow: 'Data & Dokumen' },
        'ai-ml': { step: '02', flow: 'Pemodelan AI' },
        backend: { step: '03', flow: 'API & Cloud' },
      },
      fieldNoteIdleKicker: 'Catatan singkat',
      fieldNoteIdleTitle: 'Sentuh atau arahkan ke salah satu skill di atas',
      fieldNoteIdleText:
        'Setiap teknologi di atas punya cerita penggunaannya sendiri di proyek yang saya kerjakan — silakan pilih salah satu untuk melihat detailnya.',
      certificationsTitle: 'Sertifikasi',
      awardsTitle: 'Penghargaan & Prestasi',
      languagesTitle: 'Bahasa',
    },
    skills: [
      {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        tagline: 'Merancang prediksi, membangun asisten RAG, dan menguji akurasinya secara terukur.',
        items: [
          'Demand Forecasting',
          'CatBoost',
          'LightGBM',
          'Deep Learning',
          'RAG',
          'Prompt Engineering',
          'WAPE / MAE / RMSE / TVR',
        ],
      },
      {
        id: 'backend',
        title: 'Pemrograman & Backend',
        tagline: 'Membungkus model menjadi layanan API yang rapi dan siap diakses lewat cloud.',
        items: ['Python', 'C++', 'FastAPI', 'REST APIs', 'Modal', 'Git & GitHub', 'Vercel'],
      },
      {
        id: 'data-ocr',
        title: 'Data & Document AI',
        tagline: 'Membersihkan tabel transaksi maupun pindaian nota menjadi data yang siap diolah.',
        items: [
          'Data Preprocessing & Validation',
          'Feature Engineering',
          'Pandas',
          'ChromaDB',
          'Tesseract OCR',
        ],
      },
      {
        id: 'core',
        title: 'Cara Kerja & Kolaborasi',
        items: [
          'Pemecahan Masalah',
          'Berpikir Analitis',
          'Kolaborasi Tim',
          'Dokumentasi Teknis',
        ],
      },
    ],
    skillNotes: {
      'Data Preprocessing & Validation':
        'Merapikan dan menyeragamkan data transaksi apotek dari 589 SKU sebelum masuk ke tahap pelatihan model.',
      'Feature Engineering':
        'Menyusun fitur berbasis urutan waktu sekaligus menyaring variabel yang memicu kebocoran data (data leakage).',
      Pandas: 'Andalan utama saya setiap kali mengeksplorasi, membersihkan, dan mengolah tabel data di Python.',
      ChromaDB: 'Menyimpan 694 dokumen referensi sebagai basis pengetahuan chatbot agar bisa menjawab cek stok dengan cepat.',
      'Tesseract OCR': 'Membaca teks multi-item dari foto atau pindaian faktur belanja apotek secara otomatis.',
      'Demand Forecasting':
        'Memetakan pola penjualan barang cepat laku, musiman, hingga jarang terjual untuk estimasi restock H+1–H+3.',
      CatBoost: 'Model andalan yang saya latih dan kalibrasi untuk menghasilkan rentang rekomendasi stok (kuantil P50/P80).',
      LightGBM: 'Salah satu algoritma gradient boosting yang saya gunakan saat bereksperimen dan membandingkan performa di data tabular.',
      'Deep Learning': 'Fondasi jaringan saraf tiruan yang saya pelajari secara intensif lewat program Asah led by Dicoding.',
      RAG: 'Menggabungkan pencarian dokumen relevan dengan pengklasifikasi 4 intent (akurasi uji 97,50%) agar jawaban AI tidak mengarang.',
      'Prompt Engineering':
        'Merangkai instruksi sistem yang terarah supaya respons model bahasa tetap relevan, sopan, dan konsisten.',
      'WAPE / MAE / RMSE / TVR':
        'Kombinasi metrik evaluasi bersama Forecast Bias untuk memastikan hasil prediksi model benar-benar bisa diandalkan.',
      Python: 'Bahasa pemrograman sehari-hari saya untuk mengolah data, melatih model machine learning, dan membangun API.',
      'C++': 'Bahasa yang mengasah dasar logika algoritma dan struktur data saya sejak awal kuliah.',
      FastAPI: 'Framework pilihan saya saat membungkus model forecasting, RAG, dan OCR menjadi tiga layanan microservice yang ringan.',
      'REST APIs': 'Jembatan komunikasi agar layanan AI di Python bisa mengobrol lancar dengan antarmuka React maupun backend lain.',
      Modal: 'Platform cloud serverless tempat saya menjalankan layanan FastAPI supaya model AI bisa langsung dipakai secara online.',
      'Git & GitHub': 'Ruang kerja bersama tim untuk mengatur versi kode, meninjau perubahan, dan berkolaborasi tanpa tumpang tindih.',
      Vercel: 'Tempat praktis untuk men-deploy antarmuka web modern dan membagikan tautan pratinjau dengan cepat.',
    },
    awards: [
      {
        title: 'Penerima Beasiswa German Summer Youth Course',
        stamp: '✦',
        tag: 'Beasiswa',
        tone: 'blush',
      },
      {
        title: 'Juara 1 – Olimpiade Bahasa Jerman Tingkat Provinsi Kalimantan Timur 2023 (Level A2)',
        stamp: '#1',
        tag: 'Olimpiade · 2023',
        tone: 'gold',
      },
      {
        title: 'Juara 2 – Kompetisi Pidato Bahasa Inggris',
        stamp: '#2',
        tag: 'Kompetisi',
        tone: 'accent',
      },
    ],
    languages: [
      { code: 'ID', name: 'Bahasa Indonesia', level: 'Bahasa Ibu', filled: 6 },
      { code: 'EN', name: 'Bahasa Inggris', level: 'C1', filled: 5 },
    ],
    contactSection: {
      eyebrow: 'Mari terhubung',
      title: 'Mari berdiskusi dan berkolaborasi.',
      text: 'Saat ini saya terbuka untuk kesempatan magang di bidang machine learning dan AI engineering. Jika ada peluang posisi, rencana proyek, atau ingin berdiskusi lebih lanjut seputar AI, silakan hubungi saya kapan saja.',
      footerText: 'Dirancang dengan penuh perhatian di',
    },
  },
}
