import { useEffect, useRef } from 'react'
import beeImg from '../assets/bee.png'
import santaImg from '../assets/santa.png'
import sparklesImg from '../assets/sparkles.png'
import { useLanguage } from '../context/useLanguage'
import { contact } from '../data/portfolio'
import { jumpToSection } from '../utils/smoothJump'
import { useMagnetic } from '../utils/useMagnetic'
import { IconArrowRight, IconDownload, IconPin } from './Icons'
import { socialIcons } from './socialIcons'

export default function Hero() {
  const { t } = useLanguage()
  const { profile, ui } = t
  const portraitRef = useRef(null)
  const rafRef = useRef(0)
  const magneticCta = useMagnetic(0.24, 8)

  useEffect(() => () => window.cancelAnimationFrame(rafRef.current), [])

  const onHeroMove = (e) => {
    if (e.pointerType === 'touch') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const node = portraitRef.current
    if (!node) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    if (rafRef.current) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0
      node.style.setProperty('--px', nx.toFixed(3))
      node.style.setProperty('--py', ny.toFixed(3))
    })
  }

  const onHeroLeave = () => {
    const node = portraitRef.current
    if (!node) return
    node.style.setProperty('--px', '0')
    node.style.setProperty('--py', '0')
  }

  return (
    <section
      className="hero"
      id="top"
      onPointerMove={onHeroMove}
      onPointerLeave={onHeroLeave}
    >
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
            <a
              className="btn btn--primary btn--magnetic"
              href="#projects"
              onClick={(e) => jumpToSection('projects', e)}
              {...magneticCta}
            >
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
          <div className="portrait" ref={portraitRef}>
            <img className="portrait__sparkles" src={sparklesImg} alt="" aria-hidden="true" />
            <img className="portrait__bee" src={beeImg} alt="" aria-hidden="true" />
            <img className="portrait__santa" src={santaImg} alt="" aria-hidden="true" />
            <div className="portrait__frame">
              <div className="portrait__inner">
                <img
                  className="portrait__photo"
                  src={profile.photo}
                  alt={ui.portraitAlt}
                  width="960"
                  height="1280"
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

      <a
        className="hero__scroll"
        href="#about"
        onClick={(e) => jumpToSection('about', e)}
        aria-label={ui.scrollToAbout}
      >
        <span />
      </a>
    </section>
  )
}
