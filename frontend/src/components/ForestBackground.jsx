// Subtle, fixed anime-style misty forest backdrop (pure SVG + CSS, no images).
// Scroll zoom (--scroll-p) and Morning->Dusk cross-fade (--dusk-p) are driven by AmbienceProvider.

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

const fireflies = Array.from({ length: 14 }, (_, i) => {
  const rand = seeded(i * 131 + 17)
  return {
    left: `${(rand() * 96 + 2).toFixed(1)}%`,
    top: `${(rand() * 72 + 18).toFixed(1)}%`,
    delay: `${(rand() * -12).toFixed(1)}s`,
    duration: `${(9 + rand() * 8).toFixed(1)}s`,
    size: `${(3 + rand() * 3).toFixed(1)}px`,
  }
})

// Pure-CSS lightweight falling snowflakes (two depth layers, deterministic)
const snowflakes = Array.from({ length: 28 }, (_, i) => {
  const rand = seeded(i * 257 + 43)
  const near = i >= 18
  const size = near ? 5.5 + rand() * 3 : 2.5 + rand() * 2.5
  return {
    left: `${(rand() * 100).toFixed(1)}%`,
    size: `${size.toFixed(1)}px`,
    duration: `${(near ? 8 + rand() * 5 : 13 + rand() * 8).toFixed(1)}s`,
    delay: `${(rand() * -18).toFixed(1)}s`,
    drift: `${((rand() - 0.5) * (near ? 80 : 44)).toFixed(0)}px`,
    opacity: (near ? 0.58 + rand() * 0.28 : 0.32 + rand() * 0.3).toFixed(2),
    near,
  }
})

export default function ForestBackground() {
  return (
    <div className="forest" aria-hidden="true">
      {/* Morning -> Dusk sky cross-fade via --dusk-p */}
      <div className="forest__sky forest__sky--morning" />
      <div className="forest__sky forest__sky--dusk" />

      {/* Setting sun silhouette descending behind the trees as --dusk-p grows */}
      <div className="forest__setting-sun">
        <div className="forest__sun-aura" />
        <div className="forest__sun-disc" />
      </div>

      <div className="forest__rays forest__rays--morning" />
      <div className="forest__rays forest__rays--dusk" />

      {/* Layered pine silhouettes (Morning + Dusk cross-fade, both zooming with --scroll-p) */}
      <svg className="forest__trees" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
        <g className="forest__trees-morning">
          {layers.map((layer) => (
            <path key={`m-${layer.cls}`} className={`forest__layer ${layer.cls}`} d={layer.d} />
          ))}
        </g>
        <g className="forest__trees-dusk">
          {layers.map((layer) => (
            <path key={`d-${layer.cls}`} className={`forest__layer ${layer.cls}`} d={layer.d} />
          ))}
        </g>
      </svg>

      <div className="forest__mist forest__mist--a" />
      <div className="forest__mist forest__mist--b" />
      <div className="forest__snow">
        {snowflakes.map((flake, i) => (
          <span
            key={i}
            className={flake.near ? 'is-near' : ''}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--snow-drift': flake.drift,
            }}
          />
        ))}
      </div>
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
    </div>
  )
}
