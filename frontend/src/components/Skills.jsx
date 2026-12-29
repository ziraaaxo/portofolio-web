import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import { certifications } from '../data/portfolio'
import { IconArrowRight, IconAward, IconBadge, IconExternal, IconGlobe } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SkillLogo from './SkillLogo'

const pipelineOrder = ['data-ocr', 'ai-ml', 'backend']

export default function Skills() {
  const { t } = useLanguage()
  const { skills, skillsSection, skillNotes, awards, languages, ui } = t
  const [active, setActive] = useState(null)

  const stages = pipelineOrder
    .map((id) => skills.find((g) => g.id === id))
    .filter(Boolean)
  const coreGroup = skills.find((g) => g.id === 'core')

  const activeStage = active ? skillsSection.stageLabels[active.stageId] : null

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow={skillsSection.eyebrow}
          title={skillsSection.title}
          description={skillsSection.description}
        />

        <Reveal className="pipeline">
          {stages.map((stage, i) => {
            const meta = skillsSection.stageLabels[stage.id]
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

                  <div className="skill-logo-grid" role="group" aria-label={stage.title}>
                    {stage.items.map((item) => {
                      const isSelected = active?.name === item
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`skill-logo-btn ${isSelected ? 'is-active' : ''}`}
                          aria-label={item}
                          aria-pressed={isSelected}
                          title={item}
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'touch') setActive({ name: item, stageId: stage.id })
                          }}
                          onFocus={(e) => {
                            if (e.currentTarget.matches?.(':focus-visible')) {
                              setActive({ name: item, stageId: stage.id })
                            }
                          }}
                          onClick={() =>
                            setActive((prev) =>
                              prev?.name === item ? null : { name: item, stageId: stage.id },
                            )
                          }
                        >
                          <SkillLogo name={item} />
                        </button>
                      )
                    })}
                  </div>

                  {isStageActive && (
                    <div className="stage__inline-note" aria-live="polite">
                      <span className="stage__inline-name">{active.name}</span>
                      <p className="stage__inline-text">{skillNotes[active.name]}</p>
                    </div>
                  )}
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
              {active ? `${activeStage.step} · ${activeStage.flow}` : skillsSection.fieldNoteIdleKicker}
            </span>
            <p className="field-note__name">
              {active ? active.name : skillsSection.fieldNoteIdleTitle}
            </p>
          </div>
          <p className="field-note__text">
            {active ? skillNotes[active.name] : skillsSection.fieldNoteIdleText}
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
                <IconBadge /> {skillsSection.certificationsTitle}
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
                      <span className="cert-card__issuer mono">{ui.dicodingCredential}</span>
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
                <IconAward /> {skillsSection.awardsTitle}
              </h3>
              <span className="achievement__count mono">{awards.length}</span>
            </div>

            <div className="award-cards">
              {awards.map((a) => (
                <div key={a.title} className={`award-card award-card--${a.tone}`}>
                  <span className="award-card__stamp mono" aria-hidden="true">
                    {a.stamp}
                  </span>
                  <span className="award-card__body">
                    <span className="award-card__tag mono">{a.tag}</span>
                    <span className="award-card__title">{a.title}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160} className="card achievement">
            <div className="achievement__head">
              <h3 className="achievement__title">
                <IconGlobe /> {skillsSection.languagesTitle}
              </h3>
              <span className="achievement__count mono">{languages.length}</span>
            </div>

            <div className="lang-cards">
              {languages.map((l) => (
                <div key={l.name} className="lang-card">
                  <div className="lang-card__top">
                    <span className="lang-card__code">{l.code}</span>
                    <div className="lang-card__info">
                      <span className="lang-card__name">{l.name}</span>
                      <span className="badge badge--soft">{l.level}</span>
                    </div>
                  </div>
                  <div className="language-dots" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i} className={i < l.filled ? 'is-filled' : ''} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
