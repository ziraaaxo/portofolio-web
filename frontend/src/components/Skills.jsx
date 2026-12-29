import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import { IconArrowRight } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SkillLogo from './SkillLogo'

const pipelineOrder = ['data-ocr', 'ai-ml', 'backend']

export default function Skills() {
  const { t } = useLanguage()
  const { skills, skillsSection, skillNotes } = t
  const [active, setActive] = useState(null)

  const stages = pipelineOrder
    .map((id) => skills.find((g) => g.id === id))
    .filter(Boolean)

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
      </div>
    </section>
  )
}
