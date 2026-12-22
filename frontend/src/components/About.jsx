import frogImg from '../assets/frog.png'
import { highlights, profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading eyebrow="About me" title="Curious mind, practical AI." />

        <div className="about__grid">
          <Reveal className="card about__card">
            <img className="about__frog" src={frogImg} alt="" aria-hidden="true" />
            <p className="about__lead">{profile.about}</p>
            <div className="about__interests">
              <span className="about__interests-label mono">Interests</span>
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
