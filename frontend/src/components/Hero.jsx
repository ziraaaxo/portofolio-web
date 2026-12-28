import beeImg from '../assets/bee.png'
import santaImg from '../assets/santa.png'
import sparklesImg from '../assets/sparkles.png'
import { useLanguage } from '../context/useLanguage'
import { contact } from '../data/portfolio'
import { IconArrowRight, IconDownload, IconPin } from './Icons'
import { socialIcons } from './socialIcons'

export default function Hero() {
  const { t } = useLanguage()
  const { profile, ui } = t

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <p className="hero__hello">{profile.hello}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">
            <span className="mono">~/</span>
            {profile.role}
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              {profile.ctaProjects} <IconArrowRight />
            </a>
            <a className="btn btn--ghost" href={profile.cv} download>
              <IconDownload /> {ui.downloadCv}
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__location">
              <IconPin /> {profile.shortLocation}
            </span>
            <span className="hero__divider" aria-hidden="true" />
            <ul className="hero__socials">
              {contact.socials.map((s) => {
                const Icon = socialIcons[s.id]
                return (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                      <Icon />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait">
            <img className="portrait__sparkles" src={sparklesImg} alt="" aria-hidden="true" />
            <img className="portrait__bee" src={beeImg} alt="" aria-hidden="true" />
            <img className="portrait__santa" src={santaImg} alt="" aria-hidden="true" />
            <div className="portrait__frame">
              <div className="portrait__inner">
                <img
                  className="portrait__photo"
                  src={profile.photo}
                  alt={ui.portraitAlt}
                  width="1728"
                  height="2302"
                  fetchPriority="high"
                />
              </div>
              <div className="portrait__caption">
                <span className="mono">{profile.role}</span>
                <span className="portrait__caption-dot" aria-hidden="true" />
                <span>{ui.portraitSub}</span>
              </div>
            </div>
            <span className="portrait__petal portrait__petal--a" aria-hidden="true" />
            <span className="portrait__petal portrait__petal--b" aria-hidden="true" />
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label={ui.scrollToAbout}>
        <span />
      </a>
    </section>
  )
}
