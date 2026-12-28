// Minimal stroke-based logos/glyphs for each technical skill in the pipeline.

const svgProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export default function SkillLogo({ name }) {
  switch (name) {
    // 01 · Data & Document AI
    case 'Data Preprocessing & Validation':
      return (
        <svg {...svgProps}>
          <path d="M4 5h16l-6 7v5l-4 2v-7Z" />
        </svg>
      )
    case 'Feature Engineering':
      return (
        <svg {...svgProps}>
          <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="18" cy="17" r="2" />
        </svg>
      )
    case 'Pandas':
      return (
        <svg {...svgProps}>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M4 9.5h16M4 14.5h16M9.5 4v16" />
        </svg>
      )
    case 'ChromaDB':
      return (
        <svg {...svgProps}>
          <ellipse cx="9.5" cy="12" rx="5.5" ry="6.5" />
          <ellipse cx="14.5" cy="12" rx="5.5" ry="6.5" />
        </svg>
      )
    case 'Tesseract OCR':
      return (
        <svg {...svgProps}>
          <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
          <path d="M7 12h10M9 8h6M10 16h4" />
        </svg>
      )

    // 02 · AI & Machine Learning
    case 'Demand Forecasting':
      return (
        <svg {...svgProps}>
          <path d="M4 18V5M4 18h16" />
          <path d="m7 14 4-4 3 3 5-6" />
          <circle cx="19" cy="7" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'CatBoost':
      return (
        <svg {...svgProps}>
          <path d="M6 17c0-4 2-6.5 6-6.5s6 2.5 6 6.5" />
          <path d="M6.5 11.5 5 6l4.5 2.5M17.5 11.5 19 6l-4.5 2.5" />
          <circle cx="9.8" cy="14" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="14" r="0.9" fill="currentColor" stroke="none" />
          <path d="M10.8 16.4c.7.6 1.7.6 2.4 0" />
        </svg>
      )
    case 'LightGBM':
      return (
        <svg {...svgProps}>
          <path d="M12 3 5.5 13h5l-1 8L18.5 11h-5Z" />
        </svg>
      )
    case 'Deep Learning':
      return (
        <svg {...svgProps}>
          <circle cx="5.5" cy="7.5" r="2" />
          <circle cx="5.5" cy="16.5" r="2" />
          <circle cx="12" cy="12" r="2.2" />
          <circle cx="18.5" cy="7.5" r="2" />
          <circle cx="18.5" cy="16.5" r="2" />
          <path d="m7.3 8.6 2.9 2.2M7.3 15.4l2.9-2.2M13.8 10.8l2.9-2.2M13.8 13.2l2.9 2.2" />
        </svg>
      )
    case 'RAG':
      return (
        <svg {...svgProps}>
          <path d="M5 4h9l4 4v12H5Z" />
          <path d="M14 4v4h4M8 13h5M8 16h3" />
          <circle cx="16.5" cy="15.5" r="2.3" />
          <path d="m18.2 17.2 1.8 1.8" />
        </svg>
      )
    case 'Prompt Engineering':
      return (
        <svg {...svgProps}>
          <path d="m5 8 4 4-4 4M11 16h5" />
          <path d="m18.5 5 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'WAPE / MAE / RMSE / TVR':
      return (
        <svg {...svgProps}>
          <path d="M18 5H7l6 7-6 7h11" />
        </svg>
      )

    // 03 · Programming & Backend
    case 'Python':
      return (
        <svg {...svgProps}>
          <path d="M12 4c-3 0-4 1.2-4 3.2V9h4v1H6.8C5 10 4 11.4 4 13.5S5 17 6.8 17H8v-2.2c0-1.6 1.2-2.8 3-2.8h4c1.3 0 2-.7 2-2V7.2C17 5.2 15 4 12 4Z" />
          <path d="M12 20c3 0 4-1.2 4-3.2V15h-4v-1h5.2c1.8 0 2.8-1.4 2.8-3.5S19 7 17.2 7H16v2.2c0 1.6-1.2 2.8-3 2.8H9" />
          <circle cx="10.2" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="17.4" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'C++':
      return (
        <span className="skill-logo__text mono" aria-hidden="true">
          C++
        </span>
      )
    case 'FastAPI':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M13 6.5 8.5 13H12l-1 4.5 4.5-6.5H12Z" />
        </svg>
      )
    case 'REST APIs':
      return (
        <svg {...svgProps}>
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="6.5" r="2.2" />
          <circle cx="18" cy="17.5" r="2.2" />
          <path d="m8 11 8-3.6M8 13l8 3.6" />
        </svg>
      )
    case 'Modal':
      return (
        <svg {...svgProps}>
          <path d="M4 18V7l4.2 5.2L12 8l3.8 4.2L20 7v11" />
        </svg>
      )
    case 'Git & GitHub':
      return (
        <svg {...svgProps}>
          <circle cx="6.5" cy="6.5" r="2" />
          <circle cx="17.5" cy="6.5" r="2" />
          <circle cx="6.5" cy="17.5" r="2" />
          <path d="M6.5 8.5v7M17.5 8.5c0 4-4 3.5-9.2 7.5" />
        </svg>
      )
    case 'Vercel':
      return (
        <svg {...svgProps} fill="currentColor" stroke="none">
          <path d="M12 5 20 19H4Z" />
        </svg>
      )
    default:
      return (
        <span className="skill-logo__text mono" aria-hidden="true">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )
  }
}
