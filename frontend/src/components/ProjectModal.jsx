import { useEffect, useRef } from 'react'
import { IconClose, IconExternal, IconLock } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const titleId = `${project.id}-title`

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div
        ref={panelRef}
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <IconClose />
        </button>

        <header className="modal__header">
          <p className="eyebrow eyebrow--plain mono">{project.category}</p>
          <h3 id={titleId} className="modal__title">
            {project.title}
          </h3>
          <p className="modal__subtitle">{project.subtitle}</p>
          <dl className="modal__facts">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{project.period}</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>{project.context}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>
        </header>

        <div className="modal__body">
          {project.image && (
            <figure className="modal__preview">
              <img src={project.image} alt={project.imageAlt} />
            </figure>
          )}

          {project.roleDetail && <p className="modal__role-detail">{project.roleDetail}</p>}

          <div className="modal__problem">
            <span className="mono">The problem</span>
            <p>{project.problem}</p>
          </div>

          <ol className="modal__details">
            {project.details.map((d) => (
              <li key={d.title}>
                <h4>{d.title}</h4>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>

          <div className="modal__stack">
            <span className="mono">Tech stack</span>
            <ul className="chip-list chip-list--sm">
              {project.stack.map((tech) => (
                <li key={tech} className="chip chip--sm">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="modal__footer">
          {project.demo && (
            <a className="btn btn--primary btn--sm" href={project.demo} target="_blank" rel="noreferrer">
              Visit live demo <IconExternal />
            </a>
          )}
          {!project.repo && project.repoNote && (
            <span className="project__note">
              <IconLock /> {project.repoNote}
            </span>
          )}
          {!project.demo && !project.repoNote && (
            <span className="project__note">Live demo and source code aren&rsquo;t publicly available for this project.</span>
          )}
        </footer>
      </div>
    </div>
  )
}
