# Azira Faradina — Portfolio Website

Personal portfolio website for **Azira Faradina**, an AI Engineer and Informatics undergraduate at Universitas Mulawarman. Built with **React 19** and **Vite 8**, designed around a calm, mid-tone *misty forest* editorial theme.

## Features

- **Soft Misty-Forest Theme** — Mid-tone sage canvas, warm cream surfaces, custom typography (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), and a layered CSS/SVG forest backdrop with subtle ambient motion (`prefers-reduced-motion` supported).
- **Responsive Single-Page Layout** — Floating pill navbar with scroll spy, mobile menu, and smooth section navigation across desktop, tablet, and mobile.
- **Dedicated Portrait Frame** — Soft arch frame for the profile portrait paired with custom transparent sticker accents.
- **Interactive Case Studies** — Project cards with real dashboard screenshots and an accessible detail modal (Escape key, backdrop click, and keyboard focus trap).
- **Experience, Skills & Credentials** — Vertical timeline, categorized tech stack, honors & awards, languages, and clickable Dicoding certificate links.
- **Quick Contact Actions** — One-click copy-to-clipboard email button, social links, and downloadable ATS resume PDF.

## Tech Stack

- **Frontend:** React 19, Vite 8 (JavaScript)
- **Styling:** Vanilla CSS (`frontend/src/index.css` & `frontend/src/App.css`) with CSS custom properties
- **Animations & Icons:** CSS animations/transitions, `IntersectionObserver` (`Reveal.jsx`), and inline SVG icons (`Icons.jsx`)
- **Linting:** `oxlint`

## Project Structure

```text
Porto-React/
├── AGENTS.md                 # Project guidelines & conventions
├── README.md                 # You are here
├── docs/
│   ├── profile-data.md       # Source profile & portfolio content
│   ├── design-reference.md   # Visual palette, typography, layout & asset notes
│   └── CV_ATS_Azira_Faradina.pdf
└── frontend/
    ├── index.html
    ├── public/               # Static files (profil.JPEG, favicon.png, CV PDF)
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── assets/           # Transparent PNG stickers & project screenshots
        ├── components/       # UI sections, modal, navbar & forest backdrop
        └── data/
            └── portfolio.js  # Centralized portfolio data
```

## Getting Started

Make sure you have Node.js installed, then run the following inside `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

### Other Commands

```bash
npm run lint     # Check code quality with oxlint
npm run build    # Build production bundle to frontend/dist/
npm run preview  # Preview the production build locally
```

## Updating Content

- Edit [`frontend/src/data/portfolio.js`](./frontend/src/data/portfolio.js) to update text, projects, experience, skills, certificates, or links.
- Keep [`docs/profile-data.md`](./docs/profile-data.md) and [`docs/design-reference.md`](./docs/design-reference.md) in sync as documentation.
- Replace files in `frontend/public/` for the portrait photo, favicon, or downloadable CV PDF, and `frontend/src/assets/` for stickers and project screenshots.

## Contact

- **Email:** [azirafrdina@gmail.com](mailto:azirafrdina@gmail.com)
- **GitHub:** [github.com/ziraaaxo](https://github.com/ziraaaxo)
- **LinkedIn:** [linkedin.com/in/azira-faradina-47078b42b](https://linkedin.com/in/azira-faradina-47078b42b)
- **Instagram:** [@azirabfr](https://instagram.com/azirabfr)
