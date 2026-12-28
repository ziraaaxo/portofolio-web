import { useState } from 'react'
import alienImg from '../assets/alien.png'
import { useLanguage } from '../context/useLanguage'
import { contact } from '../data/portfolio'
import FlipCard from './FlipCard'
import { IconArrowRight, IconExternal, IconFlip, IconLock } from './Icons'
import ProjectModal from './ProjectModal'
import ProjectThumb from './ProjectThumb'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const { t } = useLanguage()
  const { projects, projectsSection, ui } = t
  const [selectedId, setSelectedId] = useState(null)
  const [flippedMap, setFlippedMap] = useState({})

  const selected = selectedId ? projects.find((p) => p.id === selectedId) : null

  const setFlipped = (id, next) => {
    setFlippedMap((prev) => ({ ...prev, [id]: next }))
  }

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          description={projectsSection.description}
        />

        <div className="projects__grid">
          {projects.map((project, i) => {
            const isFlipped = Boolean(flippedMap[project.id])

            const frontFace = (
              <article className="flip-face flip-face--front">
                <ProjectThumb src={project.image} alt={project.imageAlt} />
                <div className="project__body">
                  <div className="project__meta mono">
                    <span className="project__category">{project.category}</span>
                    <span className="project__status">{project.status}</span>
                  </div>
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__subtitle">{project.subtitle}</p>
                  <p className="project__role">
                    {project.period} · {ui.rolePrefix} <strong>{project.role}</strong>
                  </p>
                  <p className="project__summary">{project.summary}</p>

                  <ul className="project__metrics">
                    {project.metrics.map((m) => (
                      <li key={m.label}>
                        <span className="project__metric-value">{m.value}</span>
                        <span className="project__metric-label">{m.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flip-cue">
                    <span className="flip-cue__text mono">
                      <IconFlip /> {ui.flipToDetails}
                    </span>
                    <button
                      type="button"
                      className="flip-cue__btn"
                      onClick={() => setFlipped(project.id, true)}
                    >
                      {ui.caseStudy} <IconArrowRight />
                    </button>
                  </div>
                </div>
              </article>
            )

            const backFace = (
              <article className="flip-face flip-face--back">
                <header className="flip-back__head">
                  <div className="flip-back__title-wrap">
                    <span className="project__category mono">{project.category}</span>
                    <h3 className="flip-back__title">{project.title}</h3>
                    <p className="flip-back__meta mono">
                      {project.role} · {project.period}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="flip-back__btn"
                    onClick={() => setFlipped(project.id, false)}
                    aria-label={ui.flipToFront}
                    title={ui.flipToFront}
                  >
                    <IconFlip />
                  </button>
                </header>

                <div className="flip-back__scroll">
                  {project.roleDetail && <p className="flip-back__role">{project.roleDetail}</p>}

                  <div className="flip-back__problem">
                    <span className="mono">{ui.theProblem}</span>
                    <p>{project.problem}</p>
                  </div>

                  <ol className="flip-back__details">
                    {project.details.map((d) => (
                      <li key={d.title}>
                        <h4>{d.title}</h4>
                        <p>{d.text}</p>
                      </li>
                    ))}
                  </ol>

                  <div className="flip-back__stack">
                    <span className="mono">{ui.techStack}</span>
                    <ul className="chip-list chip-list--sm">
                      {project.stack.map((tech) => (
                        <li key={tech} className="chip chip--sm">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="flip-back__footer">
                  {project.demo && (
                    <a
                      className="btn btn--primary btn--sm"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ui.liveDemo} <IconExternal />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setSelectedId(project.id)}
                  >
                    {ui.fullCaseStudy} <IconArrowRight />
                  </button>
                  {!project.repo && project.repoNote && (
                    <span className="project__note">
                      <IconLock /> {project.repoNote}
                    </span>
                  )}
                </footer>
              </article>
            )

            return (
              <Reveal key={project.id} delay={i * 100} className="project-flip-wrap">
                <FlipCard
                  front={frontFace}
                  back={backFace}
                  flipped={isFlipped}
                  onFlipChange={(next) => setFlipped(project.id, next)}
                  axis="y"
                  flipOnClick
                  draggable
                  tilt
                  tiltMax={7}
                  glare
                  glareOpacity={0.14}
                  hoverScale={1.015}
                  perspective={1200}
                  stiffness={170}
                  damping={21}
                  width="100%"
                  height={580}
                  radius={22}
                  background="var(--surface)"
                  color="var(--text)"
                  shadow
                  shadowColor="var(--text)"
                  shadowOpacity={0.16}
                  ariaLabel={`${project.title} — ${isFlipped ? ui.flipToFront : ui.flipToDetails}`}
                  className="project-flip"
                />
              </Reveal>
            )
          })}

          <Reveal as="article" delay={200} className="card project project--soon">
            <img className="project__alien" src={alienImg} alt="" aria-hidden="true" />
            <div>
              <p className="eyebrow eyebrow--plain mono">{projectsSection.soonEyebrow}</p>
              <h3 className="project__title">{projectsSection.soonTitle}</h3>
              <p className="project__summary">{projectsSection.soonText}</p>
              <a className="link-arrow" href={`mailto:${contact.email}`}>
                {projectsSection.soonCta} <IconArrowRight />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelectedId(null)} />}
    </section>
  )
}
