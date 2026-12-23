// Subtle, fixed anime-style misty forest backdrop (pure SVG + CSS, no images).
import { useEffect, useRef } from 'react'

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function pine(x, base, w, h) {
  const p = [
    [-0.5, 0],
    [-0.17, -0.3],
    [-0.37, -0.3],
    [-0.1, -0.58],
    [-0.27, -0.58],
    [0, -1],
    [0.27, -0.58],
    [0.1, -0.58],
    [0.37, -0.3],
    [0.17, -0.3],
    [0.5, 0],
  ]
  return `M${p.map(([px, py]) => `${(x + px * w).toFixed(1)} ${(base + py * h).toFixed(1)}`).join(' L')} Z`
}

function treeline({ seed, ground, minH, maxH, gap, width = 1440, height = 320 }) {
  const rand = seeded(seed)
  let d = `M0 ${height} L0 ${ground}`
  for (let x = 0; x <= width; x += 60) {
    const y = ground + Math.sin((x + seed) / 140) * 8
    d += ` L${x} ${y.toFixed(1)}`
  }
  d += ` L${width} ${height} Z`
  for (let x = -20; x < width + 40; x += gap * (0.6 + rand() * 0.8)) {
    const h = minH + rand() * (maxH - minH)
    const base = ground + Math.sin((x + seed) / 140) * 8 + 6
    d += ` ${pine(x, base, h * 0.42, h)}`
  }
  return d
}

const layers = [
  { d: treeline({ seed: 7, ground: 210, minH: 70, maxH: 130, gap: 34 }), cls: 'forest__layer--far' },
  { d: treeline({ seed: 31, ground: 250, minH: 80, maxH: 150, gap: 46 }), cls: 'forest__layer--mid' },
  { d: treeline({ seed: 97, ground: 292, minH: 90, maxH: 170, gap: 70 }), cls: 'forest__layer--near' },
]

const fireflies = Array.from({ length: 12 }, (_, i) => {
  const rand = seeded(i * 131 + 17)
  return {
    left: `${(rand() * 96 + 2).toFixed(1)}%`,
    top: `${(rand() * 70 + 20).toFixed(1)}%`,
    delay: `${(rand() * -12).toFixed(1)}s`,
    duration: `${(9 + rand() * 8).toFixed(1)}s`,
    size: `${(3 + rand() * 3).toFixed(1)}px`,
  }
})

export default function ForestBackground() {
  const forestRef = useRef(null)

  useEffect(() => {
    const el = forestRef.current
    if (!el) return undefined

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--scroll-p', '0')
      return undefined
    }

    let rafId = 0

    const update = () => {
      rafId = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      el.style.setProperty('--scroll-p', progress.toFixed(4))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={forestRef} className="forest" aria-hidden="true">
      <div className="forest__sky" />
      <div className="forest__sun" />
      <div className="forest__rays" />
      <svg className="forest__trees" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
        {layers.map((layer) => (
          <path key={layer.cls} className={`forest__layer ${layer.cls}`} d={layer.d} />
        ))}
      </svg>
      <div className="forest__mist forest__mist--a" />
      <div className="forest__mist forest__mist--b" />
      <div className="forest__fireflies">
        {fireflies.map((f, i) => (
          <span
            key={i}
            style={{
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
              animationDelay: f.delay,
              animationDuration: f.duration,
            }}
          />
        ))}
      </div>
      <div className="forest__grain" />
    </div>
  )
}
