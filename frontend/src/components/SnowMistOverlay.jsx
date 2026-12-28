import deerImg from '../assets/deer.png'
import { useLanguage } from '../context/useLanguage'

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Delicate sparkle flakes trailing behind the flying reindeer from the language toggle
const trailFlakes = Array.from({ length: 16 }, (_, i) => {
  const rand = seeded(i * 157 + 23)
  const isGlyph = i % 5 === 0
  const size = isGlyph ? 10 + rand() * 5 : 3.5 + rand() * 3.5
  return {
    isGlyph,
    size: `${size.toFixed(1)}px`,
    dx: `${(-40 - rand() * 290).toFixed(0)}px`,
    dy: `${(16 + rand() * 78).toFixed(0)}px`,
    dur: `${(0.75 + rand() * 0.65).toFixed(2)}s`,
    delay: `${(i * 0.045 + rand() * 0.08).toFixed(2)}s`,
    op: (isGlyph ? 0.8 + rand() * 0.18 : 0.65 + rand() * 0.3).toFixed(2),
  }
})

export default function SnowMistOverlay() {
  const { snowBurst } = useLanguage()

  if (!snowBurst) return null

  return (
    <div
      key={snowBurst.key}
      className="deer-flight"
      style={{ '--burst-x': `${snowBurst.x}px`, '--burst-y': `${snowBurst.y}px` }}
      aria-hidden="true"
    >
      <span className="deer-flight__puff" />
      {trailFlakes.map((f, i) => (
        <span
          key={i}
          className={`deer-flight__flake${f.isGlyph ? ' is-glyph' : ''}`}
          style={{
            '--f-size': f.size,
            '--f-dx': f.dx,
            '--f-dy': f.dy,
            '--f-dur': f.dur,
            '--f-delay': f.delay,
            '--f-op': f.op,
          }}
        >
          {f.isGlyph ? '❄' : null}
        </span>
      ))}
      <div className="deer-flight__mover">
        <div className="deer-flight__bob">
          <img className="deer-flight__deer" src={deerImg} alt="" width="90" height="160" />
        </div>
      </div>
    </div>
  )
}
