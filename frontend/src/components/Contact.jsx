import { useEffect, useRef, useState } from 'react'
import beeImg from '../assets/bee.png'
import bunnyImg from '../assets/bunny.png'
import iconImg from '../assets/icon.png'
import { contact, profile } from '../data/portfolio'
import { IconCheck, IconCopy, IconDownload, IconMail } from './Icons'
import Reveal from './Reveal'
import { socialIcons } from './socialIcons'

const YEAR = new Date().getFullYear()

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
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
              Get in touch
              <span className="eyebrow__line" aria-hidden="true" />
            </p>
            <h2 className="contact__title">Let&rsquo;s build something thoughtful together.</h2>
            <p className="contact__text">
              I&rsquo;m currently looking for internship opportunities in machine learning and AI engineering.
              Whether you&rsquo;re reaching out about a role, a project idea, or just want to chat about AI, feel
              free to drop me a message anytime.
            </p>

            <div className="contact__email">
              <a className="btn btn--primary" href={`mailto:${contact.email}`}>
                <IconMail /> {contact.email}
              </a>
              <button
                type="button"
                className={`btn btn--ghost btn--icon ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
              >
                {copied ? <IconCheck /> : <IconCopy />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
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
                    <strong>Resume</strong>
                    <small>PDF · ATS</small>
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <img className="footer__bunny" src={bunnyImg} alt="" aria-hidden="true" />
          <div className="footer__brand">
            <img src={iconImg} alt="" width="28" height="24" />
            <span>{profile.name}</span>
          </div>
          <p className="footer__copy">
            © {YEAR} · Crafted with care in {profile.shortLocation}
          </p>
          <a className="footer__top" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  )
}
