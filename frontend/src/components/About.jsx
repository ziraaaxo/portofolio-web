import frogImg from '../assets/frog.png'
import { useLanguage } from '../context/useLanguage'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  const { t } = useLanguage()
  const { profile, highlights } = t

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading eyebrow={profile.aboutEyebrow} title={profile.aboutTitle} />

        <div className="about__grid">
          <Reveal className="card about__card">
            <img className="about__frog" src={frogImg} alt="" aria-hidden="true" />
            <p className="about__lead">{profile.about}</p>
            <div className="about__interests">
              <span className="about__interests-label mono">{profile.interestsLabel}</span>
              <ul className="chip-list">
                {profile.interests.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <ul className="about__stats">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.label} delay={i * 80} className="card stat">
                <span className="stat__label mono">{h.label}</span>
                <span className="stat__value">{h.value}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
