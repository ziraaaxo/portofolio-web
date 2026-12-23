import { useEffect, useState } from 'react'
import iconImg from '../assets/icon.png'
import { navLinks, profile } from '../data/portfolio'
import { IconClose, IconDownload, IconMenu, IconSun, IconSunset } from './Icons'

const THEME_STORAGE_KEY = 'porto-theme'
const THEME_COLORS = {
  morning: '#D8E0D4',
  dusk: '#DFD1C4',
}

function getInitialTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dusk' ? 'dusk' : 'morning'
  } catch {
    return 'morning'
  }
}

export default function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const isDusk = theme === 'dusk'
    if (isDusk) {
      document.documentElement.dataset.theme = 'dusk'
    } else {
      delete document.documentElement.dataset.theme
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[theme])
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions).
    }
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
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
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isDusk = theme === 'dusk'
  const toggleTheme = () => setTheme((prev) => (prev === 'dusk' ? 'morning' : 'dusk'))

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <nav className="nav__inner" aria-label="Main navigation">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <img src={iconImg} alt="" width="34" height="29" />
          <span>{profile.nickname}</span>
        </a>

        <ul className="nav__links" id="nav-menu">
          {navLinks.map((link) => (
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
            <a className="btn btn--primary btn--sm" href={profile.cv} download>
              <IconDownload /> Download CV
            </a>
          </li>
        </ul>

        <div className="nav__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDusk ? 'Switch to morning ambience' : 'Switch to dusk ambience'}
            title={isDusk ? 'Morning ambience' : 'Dusk ambience'}
          >
            {isDusk ? <IconSun /> : <IconSunset />}
            <span className="theme-toggle__label">{isDusk ? 'Morning' : 'Dusk'}</span>
          </button>

          <a className="btn btn--primary btn--sm nav__cv" href={profile.cv} download>
            <IconDownload /> CV
          </a>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>
    </header>
  )
}
