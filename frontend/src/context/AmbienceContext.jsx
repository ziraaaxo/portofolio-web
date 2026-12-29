import { useCallback, useEffect, useState } from 'react'
import { AmbienceContext } from './useAmbience'

const STORAGE_KEY = 'porto-ambience'

function getInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { mode: 'auto', value: 0 }
    const parsed = JSON.parse(raw)
    if (parsed?.mode === 'manual' && typeof parsed.value === 'number') {
      return { mode: 'manual', value: Math.min(1, Math.max(0, parsed.value)) }
    }
  } catch {
    // Ignore storage errors.
  }
  return { mode: 'auto', value: 0 }
}

function updateMetaTheme(duskP) {
  const meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) return
  // Blend morning #D8E0D4 (216,224,212) -> dusk #DFD1C4 (223,209,196)
  const r = Math.round(216 + (223 - 216) * duskP)
  const g = Math.round(224 + (209 - 224) * duskP)
  const b = Math.round(212 + (196 - 212) * duskP)
  meta.setAttribute('content', `rgb(${r}, ${g}, ${b})`)
}

export function AmbienceProvider({ children }) {
  const [state, setState] = useState(getInitialState)

  const setManual = useCallback((val) => {
    const clamped = Math.min(1, Math.max(0, val))
    setState({ mode: 'manual', value: clamped })
  }, [])

  const resetAuto = useCallback(() => {
    setState((prev) => ({ mode: 'auto', value: prev.value }))
  }, [])

  // Persist choice
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage errors.
    }
  }, [state])

  // Drive --scroll-p (always follows scroll for trees) and --dusk-p (auto or manual lock)
  useEffect(() => {
    const root = document.documentElement
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let lastScrollP = -1
    let lastDuskP = -1
    let lastMetaP = -1

    const apply = (force = false) => {
      rafId = 0
      if (!force && root.dataset.navJumping === 'true') return
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const scrollP = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      const effectiveScrollP = reducedMotion ? 0 : scrollP
      const duskP = state.mode === 'manual' ? state.value : scrollP

      if (force || Math.abs(effectiveScrollP - lastScrollP) >= 0.008) {
        lastScrollP = effectiveScrollP
        root.style.setProperty('--scroll-p', effectiveScrollP.toFixed(3))
      }
      if (force || Math.abs(duskP - lastDuskP) >= 0.008) {
        lastDuskP = duskP
        root.style.setProperty('--dusk-p', duskP.toFixed(3))
      }
      if (force || Math.abs(duskP - lastMetaP) >= 0.04) {
        lastMetaP = duskP
        updateMetaTheme(duskP)
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(() => apply(false))
    }

    const onSync = () => apply(true)

    apply(true)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('porto:ambience-sync', onSync)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('porto:ambience-sync', onSync)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [state.mode, state.value])

  return (
    <AmbienceContext.Provider
      value={{
        mode: state.mode,
        manualValue: state.value,
        setManual,
        resetAuto,
      }}
    >
      {children}
    </AmbienceContext.Provider>
  )
}
