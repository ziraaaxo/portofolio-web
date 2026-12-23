import { useState } from 'react'
import { awards, certifications, languages, skills } from '../data/portfolio'
import { IconArrowRight, IconAward, IconBadge, IconExternal, IconGlobe } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const pipelineOrder = ['data-ocr', 'ai-ml', 'backend']

const stageLabels = {
  'data-ocr': { step: '01', flow: 'Input & Docs' },
  'ai-ml': { step: '02', flow: 'Model & Reasoning' },
  backend: { step: '03', flow: 'Ship & Scale' },
}

const featuredSkills = new Set([
  'Demand Forecasting',
  'CatBoost',
  'RAG',
  'Python',
  'FastAPI',
  'Modal',
  'ChromaDB',
  'Tesseract OCR',
  'Pandas',
])

const skillNotes = {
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
}

const awardMeta = (text) => {
  if (text.startsWith('1st')) return { stamp: '1st', tag: 'Olympiad · 2023', tone: 'gold' }
  if (text.startsWith('2nd')) return { stamp: '2nd', tag: 'Speech', tone: 'accent' }
  return { stamp: '✦', tag: 'Scholarship', tone: 'blush' }
}

const languageMeta = {
  Indonesian: { code: 'ID', filled: 6 },
  English: { code: 'EN', filled: 5 },
}

export default function Skills() {
  const [active, setActive] = useState(null)

  const stages = pipelineOrder
    .map((id) => skills.find((g) => g.id === id))
    .filter(Boolean)
  const coreGroup = skills.find((g) => g.id === 'core')

  const activeStage = active ? stageLabels[active.stageId] : null

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="How I build"
          title="Skills & tech stack."
          description="Instead of a plain list, here’s how my tools connect — from raw data and documents, into AI models, out to deployed APIs."
        />

        <Reveal className="pipeline">
          {stages.map((stage, i) => {
            const meta = stageLabels[stage.id]
            const isHero = stage.id === 'ai-ml'
            const isStageActive = active?.stageId === stage.id

            return (
              <div className="pipeline__slot" key={stage.id}>
                <div
                  className={`stage ${isHero ? 'stage--hero' : ''} ${isStageActive ? 'is-focused' : ''}`}
                >
                  {isHero && (
                    <svg className="stage__orbit" viewBox="0 0 260 260" aria-hidden="true">
                      <circle cx="130" cy="130" r="118" />
                      <circle cx="130" cy="130" r="96" className="stage__orbit-inner" />
                    </svg>
                  )}

                  <div className="stage__head">
                    <span className="stage__step mono">{meta.step}</span>
                    <span className="stage__flow mono">{meta.flow}</span>
                  </div>

                  <h3 className="stage__title">{stage.title}</h3>
                  <p className="stage__desc">{stage.tagline}</p>

                  <div className="stage__cloud">
                    {stage.items.map((item) => {
                      const isSelected = active?.name === item
                      const isPrimary = featuredSkills.has(item)
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`cloud-word ${isPrimary ? 'is-primary' : ''} ${isSelected ? 'is-active' : ''}`}
                          onMouseEnter={() => setActive({ name: item, stageId: stage.id })}
                          onFocus={() => setActive({ name: item, stageId: stage.id })}
                          onClick={() =>
                            setActive((prev) =>
                              prev?.name === item ? null : { name: item, stageId: stage.id },
                            )
                          }
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {i < stages.length - 1 && (
                  <div className="pipeline__connector" aria-hidden="true">
                    <span className="pipeline__line" />
                    <IconArrowRight />
                  </div>
                )}
              </div>
            )
          })}
        </Reveal>

        <Reveal className={`field-note ${active ? 'has-selection' : ''}`} aria-live="polite">
          <div className="field-note__meta">
            <span className="field-note__kicker mono">
              {active ? `${activeStage.step} · ${activeStage.flow}` : 'Field note'}
            </span>
            <p className="field-note__name">
              {active ? active.name : 'Hover or tap any skill above'}
            </p>
          </div>
          <p className="field-note__text">
            {active
              ? skillNotes[active.name]
              : 'See how each tool fits into my real projects — from cleaning 589 pharmacy SKUs to shipping FastAPI microservices on Modal.'}
          </p>
        </Reveal>

        {coreGroup && (
          <Reveal className="core-ribbon">
            <span className="core-ribbon__label mono">{coreGroup.title}</span>
            <div className="core-ribbon__grid">
              {coreGroup.items.map((item, i) => (
                <div className="core-ribbon__item" key={item}>
                  <span className="core-ribbon__num mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="core-ribbon__name">{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        )}

        <div className="achievements">
          <Reveal className="card achievement">
            <div className="achievement__head">
              <h3 className="achievement__title">
                <IconBadge /> Certifications
              </h3>
              <span className="achievement__count mono">{certifications.length}</span>
            </div>

            <div className="cert-cards">
              {certifications.map((c, i) => {
                const content = (
                  <>
                    <span className="cert-card__seal mono" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="cert-card__body">
                      <span className="cert-card__title">{c.title}</span>
                      <span className="cert-card__issuer mono">Dicoding Credential</span>
                    </span>
                    {c.url && <IconExternal className="cert-card__arrow" />}
                  </>
                )

                return c.url ? (
                  <a
                    key={c.title}
                    className="cert-card"
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={c.title} className="cert-card cert-card--static">
                    {content}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={80} className="card achievement">
            <div className="achievement__head">
              <h3 className="achievement__title">
                <IconAward /> Honors & Awards
              </h3>
              <span className="achievement__count mono">{awards.length}</span>
            </div>

            <div className="award-cards">
              {awards.map((a) => {
                const meta = awardMeta(a)
                return (
                  <div key={a} className={`award-card award-card--${meta.tone}`}>
                    <span className="award-card__stamp mono" aria-hidden="true">
                      {meta.stamp}
                    </span>
                    <span className="award-card__body">
                      <span className="award-card__tag mono">{meta.tag}</span>
                      <span className="award-card__title">{a}</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={160} className="card achievement">
            <div className="achievement__head">
              <h3 className="achievement__title">
                <IconGlobe /> Languages
              </h3>
              <span className="achievement__count mono">{languages.length}</span>
            </div>

            <div className="lang-cards">
              {languages.map((l) => {
                const meta = languageMeta[l.name] ?? { code: l.name.slice(0, 2).toUpperCase(), filled: 4 }
                return (
                  <div key={l.name} className="lang-card">
                    <div className="lang-card__top">
                      <span className="lang-card__code">{meta.code}</span>
                      <div className="lang-card__info">
                        <span className="lang-card__name">{l.name}</span>
                        <span className="badge badge--soft">{l.level}</span>
                      </div>
                    </div>
                    <div className="language-dots" aria-hidden="true">
                      {Array.from({ length: 6 }, (_, i) => (
                        <span key={i} className={i < meta.filled ? 'is-filled' : ''} />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
