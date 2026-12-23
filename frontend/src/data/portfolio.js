// Single source of truth for portfolio content (synced with docs/profile-data.md).
import apotekImg from '../assets/Apotek.png'
import karirMatchImg from '../assets/KarirMatch.png'

export const profile = {
  name: 'Azira Faradina',
  nickname: 'Azira',
  role: 'AI Engineer',
  tagline: 'I love turning real-world problems into practical, intelligent solutions.',
  location: 'Samarinda, East Kalimantan, Indonesia',
  shortLocation: 'Samarinda, Indonesia',
  availability: 'Open to internship opportunities',
  photo: '/profil.JPEG',
  cv: '/CV_ATS_Azira_Faradina.pdf',
  about:
    "I'm an Informatics undergraduate at Universitas Mulawarman focusing on Artificial Intelligence, Machine Learning, and AI Engineering. Through the Asah program led by Dicoding, I've gained hands-on experience in Python, C++, demand forecasting, Retrieval-Augmented Generation (RAG), and REST API integration. What excites me most is building, evaluating, and deploying practical AI systems that solve real-world problems.",
  interests: ['Machine Learning', 'AI Engineering', 'Cloud Computing'],
}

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

export const highlights = [
  { label: 'University', value: 'Universitas Mulawarman' },
  { label: 'GPA', value: '3.82 / 4.00' },
  { label: 'Focus', value: 'AI & Machine Learning' },
  { label: 'Based in', value: 'Samarinda, ID' },
]

export const projects = [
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
]

export const experience = [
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
]

export const skills = [
  {
    id: 'ai-ml',
    short: 'AI & ML',
    title: 'AI & Machine Learning',
    tagline: 'From forecasting pipelines to RAG assistants and rigorous evaluation.',
    icon: 'spark',
    featured: true,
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
    short: 'Backend',
    title: 'Programming & Backend',
    tagline: 'Clean APIs, cloud deployment, and reliable everyday tooling.',
    icon: 'code',
    items: ['Python', 'C++', 'FastAPI', 'REST APIs', 'Modal', 'Git & GitHub', 'Vercel'],
  },
  {
    id: 'data-ocr',
    short: 'Data & OCR',
    title: 'Data & Document AI',
    tagline: 'Turning raw tables and scanned invoices into usable data.',
    icon: 'layers',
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
    short: 'Core',
    title: 'Core Competencies',
    tagline: 'How I approach tricky problems and collaborate across teams.',
    icon: 'compass',
    items: [
      'Problem Solving',
      'Analytical Thinking',
      'Cross-Functional Collaboration',
      'Technical Documentation',
    ],
  },
]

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

export const awards = [
  'German Summer Youth Course Scholarship Recipient',
  '1st Place – East Kalimantan Provincial German Language Olympiad 2023 (A2 Level)',
  '2nd Place – English Speech Competition',
]

export const languages = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'C1' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
