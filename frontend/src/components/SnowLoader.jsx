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
        <div className="snow-loader__track" aria-hidden="true">
          <div className="snow-loader__sleigh-lane">
            <div className="snow-loader__sleigh-mover">
              <div className="snow-loader__sleigh-bob">
                <svg
                  className="snow-loader__sleigh-svg"
                  viewBox="0 0 116 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Trailing sparkle dots */}
                  <circle cx="5" cy="36" r="1.8" fill="#ffffff" opacity="0.9" />
                  <circle cx="11" cy="31" r="1.3" fill="#f3d98b" opacity="0.9" />
                  <circle cx="15" cy="39" r="1.1" fill="#ffffff" opacity="0.7" />

                  {/* Sleigh runner (soft gold) */}
                  <path
                    d="M17 41 H51 C56 41 59 38 59 34"
                    stroke="#d8b85a"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path d="M24 35 V41 M44 35 V41" stroke="#c39f42" strokeWidth="2" strokeLinecap="round" />

                  {/* Toy sack */}
                  <ellipse cx="26" cy="24" rx="7.5" ry="6.5" fill="#7e9664" />
                  <path d="M24 18 Q26 15 29 18" stroke="#5f7349" strokeWidth="1.6" strokeLinecap="round" />

                  {/* Santa body & coat */}
                  <path
                    d="M32 30 C32 23 36 19 41 19 C45 19 48 23 48 30 Z"
                    fill="#b85b52"
                  />
                  <rect x="31" y="27" width="17" height="2.6" rx="1.3" fill="#3a2f2b" />
                  <rect x="38" y="26.6" width="3.5" height="3.4" rx="0.8" fill="#e5c86b" />

                  {/* Santa head, beard & hat */}
                  <circle cx="40.5" cy="15.5" r="4.6" fill="#f4d0b5" />
                  <path
                    d="M36 16 C36.5 22 44.5 22 45 16 C43 17.6 38 17.6 36 16 Z"
                    fill="#fbfaf5"
                  />
                  <circle cx="42.5" cy="14.5" r="0.8" fill="#2b3329" />
                  <circle cx="44" cy="16" r="1" fill="#e69e94" opacity="0.7" />
                  <path
                    d="M35.5 13 C36.5 7 43 6 45.5 11.5 Z"
                    fill="#b85b52"
                  />
                  <path
                    d="M35 13 C38 11.5 43.2 11.5 46 13"
                    stroke="#fbfaf5"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="34.2" cy="8.2" r="2.1" fill="#fbfaf5" />

                  {/* Sleigh body */}
                  <path
                    d="M17 24 C17 24 20 35 28 36 H49 C53 36 55 32 55 27 C55 24 52 23 50 25 C48 27 45 27 42 27 H26 C22 27 19 25 17 24 Z"
                    fill="#c4665c"
                  />
                  <path
                    d="M18 24.5 C21 26.8 23.5 27.2 27 27.2 H44 C47 27.2 49.2 26.6 51.2 24.8"
                    stroke="#f7f2e8"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />

                  {/* Gold reins */}
                  <path
                    d="M54 27 Q68 31 82 22"
                    stroke="#d8b85a"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  {/* Reindeer legs */}
                  <g stroke="#7d563a" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M77 32 L72 41" className="reindeer-leg reindeer-leg--a" />
                    <path d="M81 33 L78 41" className="reindeer-leg reindeer-leg--b" />
                    <path d="M90 32 L95 40" className="reindeer-leg reindeer-leg--b" />
                    <path d="M94 31 L101 38" className="reindeer-leg reindeer-leg--a" />
                  </g>

                  {/* Reindeer tail & body */}
                  <circle cx="72" cy="27.5" r="2.1" fill="#efe2d0" />
                  <ellipse cx="84.5" cy="28.5" rx="11.5" ry="6.2" fill="#9a6f4c" />
                  <ellipse cx="85" cy="31.5" rx="7.5" ry="2.6" fill="#d9be9e" opacity="0.7" />

                  {/* Reindeer neck & head */}
                  <path
                    d="M91 25 C94 20 96 15 99 14 L103 18 C100 22 97 27 94 29 Z"
                    fill="#9a6f4c"
                  />
                  <ellipse cx="102.5" cy="17.5" rx="6.2" ry="4.1" fill="#a87a55" transform="rotate(-12 102.5 17.5)" />
                  <ellipse cx="97" cy="14" rx="2.6" ry="1.5" fill="#7d563a" transform="rotate(-35 97 14)" />

                  {/* Antlers */}
                  <path
                    d="M99.5 13 L97.5 6 M98.5 9.5 L94.8 8 M101.8 12.8 L103.8 5.8 M102.8 9 L106.5 7.5"
                    stroke="#6b4830"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />

                  {/* Eye, scarf & Rudolph nose */}
                  <circle cx="102" cy="16.2" r="0.9" fill="#2b3329" />
                  <circle cx="108.5" cy="17.2" r="2.1" fill="#d95f52" />
                  <circle cx="107.9" cy="16.5" r="0.7" fill="#ffd9d1" />
                  <path
                    d="M92 24 C95 25.5 98 24.5 100 22.8"
                    stroke="#b85b52"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="snow-loader__bar">
            <span className="snow-loader__fill" />
          </div>
        </div>
        <p className="snow-loader__text mono" key={phase}>
          {label}
        </p>
      </div>
    </div>
  )
}
