import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import { certifications } from '../data/portfolio'
import { IconAward, IconBadge, IconCheck, IconExternal, IconGlobe } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const RING_CIRCUMFERENCE = 2 * Math.PI * 34
const SWIPE_THRESHOLD = 68

export default function Achievements() {
  const { t } = useLanguage()
  const { skillsSection, achievementsSection, awards, languages, ui } = t
  const [activeLang, setActiveLang] = useState(null)

  // Manual swipeable certificate stack state
  const [topIndex, setTopIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [flyingDir, setFlyingDir] = useState(0)
  const pointerRef = useRef(null)
  const flyTimerRef = useRef(null)

  const totalCerts = certifications.length
  const [featuredAward, ...otherAwards] = awards

  useEffect(() => () => window.clearTimeout(flyTimerRef.current), [])

  const triggerSwipe = (dir) => {
    if (flyingDir !== 0) return
    setIsDragging(false)
    setDragX(0)
    setFlyingDir(dir)
    window.clearTimeout(flyTimerRef.current)
    flyTimerRef.current = window.setTimeout(() => {
      setTopIndex((prev) => (dir < 0 ? (prev + 1) % totalCerts : (prev - 1 + totalCerts) % totalCerts))
      setFlyingDir(0)
    }, 240)
  }

  const onCardPointerDown = (e) => {
    if (flyingDir !== 0) return
    if (e.target.closest('a, button')) return
    pointerRef.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, locked: false }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore synthetic capture failures.
    }
  }

  const onCardPointerMove = (e) => {
    const p = pointerRef.current
    if (!p || p.id !== e.pointerId) return
    const dx = e.clientX - p.startX
    const dy = e.clientY - p.startY
    if (!p.locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dy) > Math.abs(dx) * 1.15) {
        pointerRef.current = null
        setIsDragging(false)
        setDragX(0)
        return
      }
      p.locked = true
      setIsDragging(true)
    }
    setDragX(dx)
  }

  const onCardPointerUp = (e) => {
    const p = pointerRef.current
    if (!p || p.id !== e.pointerId) return
    pointerRef.current = null
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {
      // Ignore capture release errors.
    }
    const dx = e.clientX - p.startX
    const dy = e.clientY - p.startY
    setIsDragging(false)
    if (p.locked) {
      if (Math.abs(dx) >= SWIPE_THRESHOLD) triggerSwipe(dx < 0 ? -1 : 1)
      else setDragX(0)
      return
    }
    // Simple tap/click directly on the card flips smoothly to the next certificate
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      triggerSwipe(-1)
    }
  }

  const onStackKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      triggerSwipe(-1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      triggerSwipe(1)
    }
  }

  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHeading
          eyebrow={achievementsSection.eyebrow}
          title={achievementsSection.title}
        />

        <div className="cred-bento">
          {/* Top split stage: Swipeable Certifications Deck (left) + Luxury Awards Podium (right) */}
          <div className="cred-bento__top">
            {/* Left stage: Manual Swipeable Diploma Stack */}
            <Reveal className="cred-stage cred-stage--certs" onKeyDown={onStackKeyDown}>
              <span className="cred-stage__watermark mono" aria-hidden="true">
                {String(topIndex + 1).padStart(2, '0')}
              </span>

              <div className="cred-stage__head">
                <h3 className="showcase-label mono">
                  <IconBadge /> {skillsSection.certificationsTitle}
                </h3>
                <span className="cert-stack__hint mono">{ui.swipeCertHint}</span>
              </div>

              <div className="cert-stack-wrap">
                <div
                  className="cert-stack"
                  role="region"
                  aria-label={skillsSection.certificationsTitle}
                >
                  {certifications.map((c, idx) => {
                    const relPos = (idx - topIndex + totalCerts) % totalCerts
                    const isTop = relPos === 0
                    const visibleDepth = Math.min(relPos, 3)

                    const cardStyle =
                      isTop && isDragging
                        ? {
                            transform: `translate3d(${dragX}px, ${Math.abs(dragX) * 0.04}px, 0) rotate(${(dragX * 0.045).toFixed(2)}deg)`,
                            transition: 'none',
                          }
                        : undefined

                    return (
                      <article
                        key={c.title}
                        className={`cert-card-deck is-pos-${visibleDepth}${relPos > 3 ? ' is-hidden' : ''}${isTop && isDragging ? ' is-dragging' : ''}${isTop && flyingDir < 0 ? ' is-fly-left' : ''}${isTop && flyingDir > 0 ? ' is-fly-right' : ''}`}
                        style={cardStyle}
                        aria-hidden={!isTop}
                        onPointerDown={isTop ? onCardPointerDown : undefined}
                        onPointerMove={isTop ? onCardPointerMove : undefined}
                        onPointerUp={isTop ? onCardPointerUp : undefined}
                        onPointerCancel={
                          isTop
                            ? () => {
                                pointerRef.current = null
                                setIsDragging(false)
                                setDragX(0)
                              }
                            : undefined
                        }
                      >
                        <div className="cert-fan__top">
                          <span className="cert-fan__seal mono">
                            <IconCheck /> Verified
                          </span>
                          <span className="cert-fan__num mono">
                            {String(idx + 1).padStart(2, '0')} / {String(totalCerts).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="cert-card-deck__body">
                          <span className="cert-card-deck__issuer mono">
                            {ui.dicodingCredential}
                          </span>
                          <h4 className="cert-card-deck__title">{c.title}</h4>
                        </div>

                        <div className="cert-card-deck__foot">
                          {c.url ? (
                            <a
                              className="cert-card-deck__link"
                              href={c.url}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={isTop ? undefined : -1}
                            >
                              {ui.openCredential} <IconExternal />
                            </a>
                          ) : (
                            <span className="cert-card-deck__issuer mono">
                              {ui.dicodingCredential}
                            </span>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>

                <div className="cert-stack__dots">
                  {certifications.map((c, i) => (
                    <button
                      key={c.title}
                      type="button"
                      className={`cert-stack__dot ${i === topIndex ? 'is-active' : ''}`}
                      aria-label={c.title}
                      aria-current={i === topIndex ? 'true' : undefined}
                      onClick={() => {
                        if (flyingDir === 0) setTopIndex(i)
                      }}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right stage: High-Contrast Golden Foil Awards Podium */}
            <Reveal delay={90} className="cred-stage cred-stage--awards">
              <div className="cred-stage__head">
                <h3 className="showcase-label mono">
                  <IconAward /> {skillsSection.awardsTitle}
                </h3>
                <span className="cert-stack__hint mono">0{awards.length}</span>
              </div>

              <div className="awards-podium">
                {featuredAward && (
                  <article className="trophy-hero">
                    <div className="trophy-card__medal trophy-card__medal--lg" aria-hidden="true">
                      <span className="trophy-card__ribbon trophy-card__ribbon--l" />
                      <span className="trophy-card__ribbon trophy-card__ribbon--r" />
                      <span className="trophy-card__coin mono">{featuredAward.stamp}</span>
                    </div>
                    <div className="trophy-hero__copy">
                      <span className="trophy-hero__tag mono">{featuredAward.tag}</span>
                      <h4 className="trophy-hero__title">{featuredAward.title}</h4>
                    </div>
                  </article>
                )}

                <div className="trophy-subgrid">
                  {otherAwards.map((a) => (
                    <article key={a.title} className={`trophy-card trophy-card--${a.tone}`}>
                      <div className="trophy-card__medal" aria-hidden="true">
                        <span className="trophy-card__ribbon trophy-card__ribbon--l" />
                        <span className="trophy-card__ribbon trophy-card__ribbon--r" />
                        <span className="trophy-card__coin mono">{a.stamp}</span>
                      </div>
                      <span className="trophy-card__tag mono">{a.tag}</span>
                      <h4 className="trophy-card__title">{a.title}</h4>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom full-width strip: Interactive Language Gauges + Greeting Bubbles */}
          <Reveal delay={140} className="lang-gauges">
            {languages.map((l) => {
              const ratio = Math.min(1, Math.max(0, l.filled / 6))
              const dashOffset = RING_CIRCUMFERENCE * (1 - ratio)
              const isOpen = activeLang === l.code

              return (
                <button
                  key={l.code}
                  type="button"
                  className={`lang-gauge ${isOpen ? 'is-open' : ''}`}
                  aria-pressed={isOpen}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') setActiveLang(l.code)
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== 'touch') setActiveLang(null)
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches?.(':focus-visible')) setActiveLang(l.code)
                  }}
                  onBlur={() => setActiveLang(null)}
                  onClick={() => setActiveLang((prev) => (prev === l.code ? null : l.code))}
                >
                  <span className="lang-gauge__watermark mono" aria-hidden="true">
                    {l.code}
                  </span>

                  <span className="lang-gauge__bubble" aria-live="polite">
                    {l.greeting}
                  </span>

                  <div className="lang-gauge__ring" aria-hidden="true">
                    <svg viewBox="0 0 84 84">
                      <circle className="lang-gauge__track" cx="42" cy="42" r="34" />
                      <circle
                        className="lang-gauge__progress"
                        cx="42"
                        cy="42"
                        r="34"
                        strokeDasharray={RING_CIRCUMFERENCE.toFixed(2)}
                        style={{ '--ring-offset': dashOffset.toFixed(2) }}
                      />
                    </svg>
                    <span className="lang-gauge__code mono">{l.code}</span>
                  </div>

                  <div className="lang-gauge__meta">
                    <span className="lang-gauge__kicker mono">
                      <IconGlobe /> {skillsSection.languagesTitle}
                    </span>
                    <span className="lang-gauge__name">{l.name}</span>
                    <span className="badge badge--soft">{l.level}</span>
                  </div>
                </button>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
