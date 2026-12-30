import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/useLanguage'
import { certifications } from '../data/portfolio'
import { IconAward, IconBadge, IconCheck, IconExternal, IconGlobe } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const RING_CIRCUMFERENCE = 2 * Math.PI * 34
const SWIPE_THRESHOLD = 52
const AUTO_SWIPE_MS = 5000
const EXIT_MS = 380
const TAP_MS = 320

export default function Achievements() {
  const { t } = useLanguage()
  const { skillsSection, achievementsSection, awards, languages, ui } = t
  const [activeLang, setActiveLang] = useState(null)

  // Seamless physical wallet-deck certificate stack state
  const [topIndex, setTopIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [stackWidth, setStackWidth] = useState(420)
  const [exiting, setExiting] = useState(null) // { idx, fromX, mode }
  const [entering, setEntering] = useState(null) // { idx, fromX, fromRot, mode }
  const [isPaused, setIsPaused] = useState(false)
  const busyRef = useRef(false)
  const pointerRef = useRef(null)
  const animTimerRef = useRef(null)
  const stackRef = useRef(null)

  const totalCerts = certifications.length
  const prevIndex = (topIndex - 1 + totalCerts) % totalCerts
  const [featuredAward, ...otherAwards] = awards

  useEffect(() => () => window.clearTimeout(animTimerRef.current), [])

  const getPrevPull = (dx, width) => {
    const startX = -width * 0.92
    const x = Math.min(0, startX + dx * 1.15)
    const progress = Math.min(1, Math.max(0, dx / (width * 0.55)))
    const rot = -7 * (1 - progress)
    return { x, rot, progress }
  }

  const goStep = useCallback(
    (step, fromX = 0) => {
      if (busyRef.current) return
      busyRef.current = true
      setIsDragging(false)
      setDragX(0)

      const currIdx = topIndex
      const nextIdx = (currIdx + step + totalCerts) % totalCerts
      const isSwipe = fromX !== 0
      const duration = isSwipe ? EXIT_MS : TAP_MS

      if (step < 0) {
        // Going back (tap or swipe right): deal the previous card in from the left on top
        setExiting(null)
        if (isSwipe) {
          const width = stackRef.current?.offsetWidth || 420
          const { x, rot } = getPrevPull(fromX, width)
          setEntering({ idx: nextIdx, fromX: x, fromRot: rot, mode: 'swipe' })
        } else {
          setEntering({ idx: nextIdx, fromX: null, fromRot: -6, mode: 'tap' })
        }
        setTopIndex(nextIdx)
      } else {
        // Going forward (tap or swipe left): slide current top card off to the left
        setEntering(null)
        setExiting({ idx: currIdx, fromX, mode: isSwipe ? 'swipe' : 'tap' })
        setTopIndex(nextIdx)
      }

      window.clearTimeout(animTimerRef.current)
      animTimerRef.current = window.setTimeout(() => {
        setExiting(null)
        setEntering(null)
        busyRef.current = false
      }, duration)
    },
    [topIndex, totalCerts],
  )

  const jumpToCert = (targetIdx) => {
    if (busyRef.current || targetIdx === topIndex) return
    const forward = targetIdx > topIndex
    busyRef.current = true
    setIsDragging(false)
    setDragX(0)
    if (forward) {
      setEntering(null)
      setExiting({ idx: topIndex, fromX: 0, mode: 'tap' })
    } else {
      setExiting(null)
      setEntering({ idx: targetIdx, fromX: null, fromRot: -6, mode: 'tap' })
    }
    setTopIndex(targetIdx)
    window.clearTimeout(animTimerRef.current)
    animTimerRef.current = window.setTimeout(() => {
      setExiting(null)
      setEntering(null)
      busyRef.current = false
    }, TAP_MS)
  }

  // Auto-swipe certificates; pause while hovering/dragging/animating/tab hidden
  useEffect(() => {
    if (isPaused || isDragging || exiting || entering) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = window.setInterval(() => {
      if (!document.hidden) goStep(1, 0)
    }, AUTO_SWIPE_MS)
    return () => window.clearInterval(id)
  }, [isPaused, isDragging, exiting, entering, goStep])

  const onStackPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    if (e.target.closest('a, button')) return
    if (busyRef.current) return
    setStackWidth(e.currentTarget.offsetWidth || 420)
    pointerRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      locked: false,
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore synthetic capture failures.
    }
  }

  const onStackPointerMove = (e) => {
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

  const onStackPointerUp = (e) => {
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
      if (Math.abs(dx) >= SWIPE_THRESHOLD) {
        goStep(dx < 0 ? 1 : -1, dx)
      } else {
        setDragX(0)
      }
      return
    }
    // Tap left side of the stack for previous, center/right for next
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const rect = e.currentTarget.getBoundingClientRect()
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width)
      goStep(relX < 0.35 ? -1 : 1, 0)
    }
  }

  const onStackPointerCancel = () => {
    pointerRef.current = null
    setIsDragging(false)
    setDragX(0)
  }

  const onStackKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goStep(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goStep(-1)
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
            {/* Left stage: Swipeable Diploma Stack */}
            <Reveal className="cred-stage cred-stage--certs" onKeyDown={onStackKeyDown}>
              <span className="cred-stage__watermark" aria-hidden="true">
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
                  ref={stackRef}
                  className={`cert-stack${isDragging ? ' is-dragging' : ''}`}
                  role="region"
                  aria-label={skillsSection.certificationsTitle}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') setIsPaused(true)
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== 'touch') setIsPaused(false)
                  }}
                  onPointerDown={onStackPointerDown}
                  onPointerMove={onStackPointerMove}
                  onPointerUp={onStackPointerUp}
                  onPointerCancel={onStackPointerCancel}
                >
                  {certifications.map((c, idx) => {
                    const isExiting = exiting?.idx === idx
                    const isEntering = entering?.idx === idx
                    const relPos = (idx - topIndex + totalCerts) % totalCerts
                    const isTop = relPos === 0 && !isExiting
                    const isPullingNext = isDragging && dragX < 0
                    const isPullingPrev = isDragging && dragX > 0
                    const isPrevCard = isPullingPrev && idx === prevIndex && !isExiting
                    const visibleDepth = Math.min(relPos, 3)

                    let cardStyle
                    let stateClass = relPos > 3 ? 'is-hidden' : `is-pos-${visibleDepth}`

                    if (isExiting) {
                      const fx = exiting.fromX || 0
                      stateClass = `is-exiting-left is-${exiting.mode}`
                      cardStyle = {
                        '--exit-x': `${fx.toFixed(1)}px`,
                        '--exit-y': `${(Math.abs(fx) * 0.04).toFixed(1)}px`,
                        '--exit-rot': `${(fx * 0.045).toFixed(2)}deg`,
                      }
                    } else if (isEntering) {
                      stateClass = `is-entering-left is-${entering.mode}`
                      if (entering.fromX !== null) {
                        cardStyle = {
                          '--enter-x': `${entering.fromX.toFixed(1)}px`,
                          '--enter-rot': `${entering.fromRot.toFixed(2)}deg`,
                        }
                      }
                    } else if (isPrevCard) {
                      // Pull previous card smoothly in from the left under your fingertip
                      const { x, rot } = getPrevPull(dragX, stackWidth)
                      stateClass = 'is-pulling-prev'
                      cardStyle = {
                        transform: `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${rot.toFixed(2)}deg)`,
                        transition: 'none',
                      }
                    } else if (isTop && isPullingNext) {
                      cardStyle = {
                        transform: `translate3d(${dragX.toFixed(1)}px, ${(Math.abs(dragX) * 0.04).toFixed(1)}px, 0) rotate(${(dragX * 0.045).toFixed(2)}deg)`,
                        transition: 'none',
                      }
                    } else if (isTop && isPullingPrev) {
                      // Gently tuck current card back as previous card is pulled over it
                      const { progress } = getPrevPull(dragX, stackWidth)
                      const scale = 1 - progress * 0.045
                      const tx = progress * 14
                      const ty = progress * 12
                      const rot = progress * 2.8
                      cardStyle = {
                        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                        transition: 'none',
                      }
                    }

                    return (
                      <article
                        key={c.title}
                        className={`cert-card-deck ${stateClass}${isTop && isPullingNext ? ' is-dragging' : ''}`}
                        style={cardStyle}
                        aria-hidden={!isTop}
                      >
                        <div className="cert-fan__top">
                          <span className="cert-fan__seal mono">
                            <IconCheck /> {ui.certSeal}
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
                      onClick={() => jumpToCert(i)}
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
