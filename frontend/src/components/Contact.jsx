import { useEffect, useRef, useState } from 'react'
import beeImg from '../assets/bee.png'
import bunnyImg from '../assets/bunny.png'
import iconImg from '../assets/icon.png'
import treeImg from '../assets/tree.png'
import { useLanguage } from '../context/useLanguage'
import { contact } from '../data/portfolio'
import { jumpToSection } from '../utils/smoothJump'
import { useMagnetic } from '../utils/useMagnetic'
import { IconCheck, IconCopy, IconDownload, IconMail } from './Icons'
import Reveal from './Reveal'
import { socialIcons } from './socialIcons'

const YEAR = new Date().getFullYear()

// Deterministic celebratory gold & snow particles for Copy Email button
const COPY_SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 === 0 ? 0.14 : -0.1)
  const dist = 34 + (i % 3) * 16
  return {
    dx: `${(Math.cos(angle) * dist).toFixed(1)}px`,
    dy: `${(Math.sin(angle) * dist - 6).toFixed(1)}px`,
    size: `${(4 + (i % 3) * 2).toFixed(0)}px`,
    delay: `${((i % 4) * 0.025).toFixed(3)}s`,
    gold: i % 2 === 0,
  }
})

export default function Contact() {
  const { t } = useLanguage()
  const { profile, contactSection, ui } = t
  const [copied, setCopied] = useState(false)
  const [sparkKey, setSparkKey] = useState(0)
  const timer = useRef(null)
  const sparkTimer = useRef(null)
  const magneticMail = useMagnetic(0.22, 8)

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(sparkTimer.current)
    },
    [],
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setSparkKey((k) => k + 1)
      clearTimeout(timer.current)
      clearTimeout(sparkTimer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
      sparkTimer.current = setTimeout(() => setSparkKey(0), 900)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <>
      <section className="section section--contact" id="contact">
        <div className="container">
          <Reveal className="card contact">
            <img className="contact__bee" src={beeImg} alt="" aria-hidden="true" />
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow__line" aria-hidden="true" />
              {contactSection.eyebrow}
              <span className="eyebrow__line" aria-hidden="true" />
            </p>
            <h2 className="contact__title">{contactSection.title}</h2>
            <p className="contact__text">{contactSection.text}</p>

            <div className="contact__email">
              <a
                className="btn btn--primary btn--magnetic"
                href={`mailto:${contact.email}`}
                {...magneticMail}
              >
                <IconMail /> {contact.email}
              </a>
              <div className="copy-wrap">
                <button
                  type="button"
                  className={`btn btn--ghost btn--icon ${copied ? 'is-copied' : ''}`}
                  onClick={copyEmail}
                  aria-label={copied ? ui.emailCopied : ui.copyEmail}
                >
                  {copied ? <IconCheck /> : <IconCopy />}
                </button>
                {sparkKey > 0 && (
                  <span key={sparkKey} className="copy-burst" aria-hidden="true">
                    {COPY_SPARKS.map((s, i) => (
                      <span
                        key={i}
                        className={`copy-burst__dot ${s.gold ? 'is-gold' : ''}`}
                        style={{
                          '--sx': s.dx,
                          '--sy': s.dy,
                          '--ss': s.size,
                          '--sd': s.delay,
                        }}
                      />
                    ))}
                  </span>
                )}
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? ui.emailCopiedSr : ''}
              </span>
            </div>

            <ul className="contact__socials">
              {contact.socials.map((s) => {
                const Icon = socialIcons[s.id]
                return (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      <Icon />
                      <span>
                        <strong>{s.label}</strong>
                        <small>{s.handle}</small>
                      </span>
                    </a>
                  </li>
                )
              })}
              <li>
                <a href={profile.cv} download>
                  <IconDownload />
                  <span>
                    <strong>{ui.resume}</strong>
                    <small>{ui.resumeMeta}</small>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__snow" aria-hidden="true">
          <svg
            className="footer__snow-back"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            <path
              d="M0 36 C48 16 112 18 176 38 C236 56 292 22 364 34 C432 45 488 68 576 62 C664 56 734 42 824 58 C918 74 996 44 1094 52 C1184 59 1244 30 1326 36 C1384 40 1418 52 1440 58 V80 H0 Z"
              fill="#e4eef0"
            />
          </svg>
        </div>
        <img className="footer__tree" src={treeImg} alt="" aria-hidden="true" />
        <img className="footer__bunny" src={bunnyImg} alt="" aria-hidden="true" />
        <div className="footer__snow footer__snow--front" aria-hidden="true">
          <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
            <defs>
              <linearGradient id="footer-snow-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="56%" stopColor="#f5f9fa" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#eef4f5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 22 C52 10 108 18 168 28 C234 38 288 14 358 22 C436 32 496 42 586 30 C668 19 742 28 834 36 C926 44 1004 20 1102 26 C1190 32 1254 40 1332 24 C1384 14 1416 20 1440 28 V56 H0 Z"
              fill="url(#footer-snow-fade)"
            />
            <path
              d="M0 22 C52 10 108 18 168 28 C234 38 288 14 358 22 C436 32 496 42 586 30 C668 19 742 28 834 36 C926 44 1004 20 1102 26 C1190 32 1254 40 1332 24 C1384 14 1416 20 1440 28 V32 C1416 24 1384 18 1332 28 C1254 44 1190 36 1102 30 C1004 24 926 48 834 40 C742 32 668 23 586 34 C496 46 436 36 358 26 C288 18 234 42 168 32 C108 22 52 14 0 26 Z"
              fill="#d5e2e4"
              fillOpacity="0.78"
            />
          </svg>
        </div>
        <div className="container footer__inner">
          <div className="footer__brand">
            <img src={iconImg} alt="" width="28" height="24" />
            <span>{profile.name}</span>
          </div>
          <p className="footer__copy">
            © {YEAR} · {contactSection.footerText} {profile.shortLocation}
          </p>
          <a className="footer__top" href="#top" onClick={(e) => jumpToSection('top', e)}>
            {ui.backToTop}
          </a>
        </div>
      </footer>
    </>
  )
}
