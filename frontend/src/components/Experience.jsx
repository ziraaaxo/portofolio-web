import { useLanguage } from '../context/useLanguage'
import { IconPin } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLanguage()
  const { experience, experienceSection } = t

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading eyebrow={experienceSection.eyebrow} title={experienceSection.title} />

        <ol className="timeline">
          {experience.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100} className="timeline__item">
              <span className="timeline__node" aria-hidden="true" />
              <div className="card timeline__card">
                <div className="timeline__top">
                  <span className="badge">{item.type}</span>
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
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
