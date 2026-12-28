import { useEffect, useState } from 'react'
import matahariImg from '../assets/matahari.png'
import { useLanguage } from '../context/useLanguage'

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Deterministic lightweight snowstorm flakes (pure GPU transform animations)
const stormFlakes = Array.from({ length: 40 }, (_, i) => {
  const rand = seeded(i * 97 + 13)
  const streak = i % 3 === 0
  return {
    left: `${(rand() * 130 - 15).toFixed(1)}%`,
    top: `${(rand() * 100 - 20).toFixed(1)}%`,
    size: `${(streak ? 3 + rand() * 2.5 : 4 + rand() * 7).toFixed(1)}px`,
    length: streak ? `${(16 + rand() * 22).toFixed(0)}px` : undefined,
    duration: `${(0.7 + rand() * 0.85).toFixed(2)}s`,
    delay: `${(rand() * -1.4).toFixed(2)}s`,
    opacity: (0.45 + rand() * 0.5).toFixed(2),
    streak,
  }
})

export default function SnowLoader() {
  const { t } = useLanguage()
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done'
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'done' : 'storm'
  })

  const isDone = phase === 'done'

  useEffect(() => {
    if (isDone) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const t1 = window.setTimeout(() => setPhase('sunrise'), 1050)
    const t2 = window.setTimeout(() => setPhase('retreat'), 2100)
    const t3 = window.setTimeout(() => setPhase('done'), 2950)

    const onKey = (e) => {
      if (e.key === 'Escape') setPhase('done')
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.removeEventListener('keydown', onKey)
    }
  }, [isDone])

  if (isDone) return null

  const label = phase === 'storm' ? t.ui.loaderStorm : t.ui.loaderSunrise

  return (
    <div
      className={`snow-loader is-${phase}`}
      role="status"
      aria-live="polite"
      aria-label={label}
      onClick={() => setPhase('done')}
    >
      <div className="snow-loader__veil" />

      <div className="snow-loader__storm" aria-hidden="true">
        {stormFlakes.map((f, i) => (
          <span
            key={i}
            className={f.streak ? 'is-streak' : ''}
            style={{
              left: f.left,
              top: f.top,
              width: f.streak ? f.length : f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
            }}
          />
        ))}
      </div>

      <div className="snow-loader__sun-wrap" aria-hidden="true">
        <span className="snow-loader__glow" />
        <img className="snow-loader__sun" src={matahariImg} alt="" width="148" height="148" />
      </div>

      <div className="snow-loader__hud">
        <p className="snow-loader__title" aria-hidden="true">
          {Array.from(t.ui.loaderTitle).map((ch, i) => (
            <span
              key={i}
              className="snow-loader__char"
              style={{ animationDelay: `${(i * 0.055).toFixed(3)}s` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </p>
        <div className="snow-loader__bar" aria-hidden="true">
          <span className="snow-loader__fill" />
        </div>
        <p className="snow-loader__text mono" key={phase}>
          {label}
        </p>
      </div>
    </div>
  )
}
