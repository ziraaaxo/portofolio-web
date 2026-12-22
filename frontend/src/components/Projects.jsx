import { useState } from 'react'
import alienImg from '../assets/alien.png'
import { contact, projects } from '../data/portfolio'
import { IconArrowRight, IconExternal, IconLock } from './Icons'
import ProjectModal from './ProjectModal'
import ProjectThumb from './ProjectThumb'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've brought to life."
          description="From demand forecasting and RAG assistants to career-matching tools — every project here started with a real problem worth solving."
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
                  {project.period} · Role: <strong>{project.role}</strong>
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
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => setSelected(project)}>
                    Case study <IconArrowRight />
                  </button>
                  {project.demo && (
                    <a className="btn btn--ghost btn--sm" href={project.demo} target="_blank" rel="noreferrer">
                      Live demo <IconExternal />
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
              <p className="eyebrow eyebrow--plain mono">In the works</p>
              <h3 className="project__title">More projects on the way</h3>
              <p className="project__summary">
                I&rsquo;m always tinkering with new ideas in machine learning and AI engineering. Have something
                interesting in mind? I&rsquo;d love to collaborate.
              </p>
              <a className="link-arrow" href={`mailto:${contact.email}`}>
                Say hello <IconArrowRight />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
