import { useState } from 'react'
import alienImg from '../assets/alien.png'
import { useLanguage } from '../context/useLanguage'
import { contact } from '../data/portfolio'
import { IconArrowRight, IconExternal, IconLock } from './Icons'
import ProjectModal from './ProjectModal'
import ProjectThumb from './ProjectThumb'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const { t } = useLanguage()
  const { projects, projectsSection, ui } = t
  const [selectedId, setSelectedId] = useState(null)

  const selected = selectedId ? projects.find((p) => p.id === selectedId) : null

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          description={projectsSection.description}
        />

        <div className="projects__grid">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.id} delay={i * 100} className="card project">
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

                <ul className="chip-list chip-list--sm">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip chip--sm">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => setSelectedId(project.id)}
                  >
                    {ui.caseStudy} <IconArrowRight />
                  </button>
                  {project.demo && (
                    <a className="btn btn--ghost btn--sm" href={project.demo} target="_blank" rel="noreferrer">
                      {ui.liveDemo} <IconExternal />
                    </a>
                  )}
                  {!project.repo && project.repoNote && (
                    <span className="project__note">
                      <IconLock /> {project.repoNote}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}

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
