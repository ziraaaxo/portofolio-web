import { useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import { IconCompass, IconPin } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLanguage()
  const { experience, experienceSection } = t
  const [hoveredYear, setHoveredYear] = useState(null)

  const chronological = [...experience].sort((a, b) => Number(a.year) - Number(b.year))

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow={experienceSection.eyebrow}
          title={experienceSection.title}
          description={experienceSection.description}
        />

        <Reveal className="journey-map">
          {/* Subtle topographic contour lines */}
          <svg className="journey-map__topo" viewBox="0 0 1120 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <ellipse cx="190" cy="140" rx="220" ry="130" />
            <ellipse cx="190" cy="140" rx="140" ry="82" />
            <ellipse cx="940" cy="390" rx="250" ry="140" />
            <ellipse cx="940" cy="390" rx="165" ry="90" />
            <ellipse cx="590" cy="80" rx="180" ry="85" />
          </svg>

          <div className="journey-map__header">
            <span className="journey-map__coords mono">
              <IconCompass /> {experienceSection.coords}
            </span>
          </div>

          {/* Desktop winding horizontal trail with year bullet waypoints */}
          <div className="journey-trail" aria-hidden="true">
            <svg className="journey-trail__svg" viewBox="0 0 1000 150" preserveAspectRatio="none">
              <path
                className="journey-trail__bed"
                d="M 10,82 C 110,82 145,28 220,28 C 340,28 425,74 585,74 C 725,74 815,32 920,32 C 958,32 975,42 990,46"
              />
              <path
                className="journey-trail__path"
                d="M 10,82 C 110,82 145,28 220,28 C 340,28 425,74 585,74 C 725,74 815,32 920,32 C 958,32 975,42 990,46"
              />
            </svg>

            <div className="journey-trail__nodes">
              {chronological.map((item, i) => {
                const posClass = i === 0 ? 'is-start' : 'is-mid'
                const isActive = hoveredYear === item.year
                return (
                  <div
                    key={item.year}
                    className={`trail-stop ${posClass} ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setHoveredYear(item.year)}
                    onMouseLeave={() => setHoveredYear(null)}
                  >
                    <span className="trail-stop__dot" />
                    <span className="trail-stop__year mono">{item.year}</span>
                    <span className="trail-stop__sub">{item.org}</span>
                    <span className="trail-stop__tether" />
                  </div>
                )
              })}

              <div className="trail-stop is-end">
                <span className="trail-stop__dot trail-stop__dot--goal" />
                <span className="trail-stop__year mono">{experienceSection.goalYear}</span>
                <span className="trail-stop__sub">{experienceSection.goalLabel}</span>
              </div>
            </div>
          </div>

          {/* Full-width map cards paired with each year waypoint */}
          <ol className="journey-cards">
            {chronological.map((item, i) => {
              const isActive = hoveredYear === item.year
              return (
                <li
                  key={item.title}
                  className={`journey-card-wrap ${i === 1 ? 'journey-card-wrap--wide' : ''} ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setHoveredYear(item.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                >
                  {/* Mobile vertical year bullet point */}
                  <span className="journey-mobile-node" aria-hidden="true">
                    <span className="journey-mobile-dot" />
                    <span className="journey-mobile-year mono">{item.year}</span>
                  </span>

                  <div className="card journey-card">
                    <div className="timeline__top">
                      <div className="journey-card__badges">
                        <span className="journey-year-pill mono">{item.year}</span>
                        <span className="badge">{item.type}</span>
                      </div>
                      <span className="timeline__period mono">{item.period}</span>
                    </div>
                    <h3 className="timeline__title">{item.title}</h3>
                    <p className="timeline__org">{item.org}</p>
                    <p className="timeline__location">
                      <IconPin /> {item.location}
                    </p>
                    <ul className="timeline__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}

            {/* Mobile goal waypoint */}
            <li className="journey-mobile-goal">
              <span className="journey-mobile-node" aria-hidden="true">
                <span className="journey-mobile-dot journey-mobile-dot--goal" />
                <span className="journey-mobile-year mono">{experienceSection.goalYear}</span>
              </span>
              <div className="journey-goal-pill">
                <strong>{experienceSection.goalLabel}</strong>
                <span>{experienceSection.goalSub}</span>
              </div>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
