import { awards, certifications, languages, skills } from '../data/portfolio'
import { IconAward, IconBadge, IconExternal, IconGlobe } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading eyebrow="Toolkit" title="Skills & tech stack." />

        <div className="skills__grid">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 80} className="card skill">
              <span className="skill__index mono">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="skill__title">{group.title}</h3>
              <ul className="chip-list">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="achievements">
          <Reveal className="card achievement">
            <h3 className="achievement__title">
              <IconBadge /> Certifications
            </h3>
            <ul className="achievement__list">
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.url ? (
                    <a
                      className="achievement__link"
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{c.title}</span>
                      <IconExternal />
                    </a>
                  ) : (
                    <span>{c.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="card achievement">
            <h3 className="achievement__title">
              <IconAward /> Honors & Awards
            </h3>
            <ul className="achievement__list">
              {awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="card achievement">
            <h3 className="achievement__title">
              <IconGlobe /> Languages
            </h3>
            <ul className="language-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span className="badge badge--soft">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
