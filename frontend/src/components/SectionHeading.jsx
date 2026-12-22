import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, children }) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow__line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
      {children}
    </Reveal>
  )
}
