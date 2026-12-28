import { useEffect, useRef, useState } from 'react'
import iconImg from '../assets/icon.png'
import { useLanguage } from '../context/useLanguage'
import { IconClose, IconDownload, IconMenu } from './Icons'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)

  const handleLangClick = (next) => {
    const rect = toggleRef.current?.getBoundingClientRect()
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined
    setLang(next, origin)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = t.navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [t.navLinks])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <nav className="nav__inner" aria-label={t.ui.navAria}>
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <img src={iconImg} alt="" width="34" height="29" />
          <span>{t.profile.nickname}</span>
        </a>

        <ul className="nav__links" id="nav-menu">
          {t.navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : ''}
                aria-current={active === link.id ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav__cv-mobile">
            <a className="btn btn--primary btn--sm" href={t.profile.cv} download>
              <IconDownload /> {t.ui.downloadCv}
            </a>
          </li>
        </ul>

        <div className="nav__actions">
          <div ref={toggleRef} className="lang-toggle" role="group" aria-label={t.ui.langSwitchAria}>
            <button
              type="button"
              className={`lang-toggle__btn mono ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => handleLangClick('en')}
              title="English"
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-toggle__btn mono ${lang === 'id' ? 'is-active' : ''}`}
              aria-pressed={lang === 'id'}
              onClick={() => handleLangClick('id')}
              title="Bahasa Indonesia"
            >
              ID
            </button>
          </div>

          <a className="btn btn--primary btn--sm nav__cv" href={t.profile.cv} download>
            <IconDownload /> {t.ui.cvShort}
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>
    </header>
  )
}
