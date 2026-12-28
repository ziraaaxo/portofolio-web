import { useCallback, useEffect, useRef, useState } from 'react'
import { translations } from '../data/portfolio'
import { LanguageContext } from './useLanguage'

const LANG_STORAGE_KEY = 'porto-lang'

function getInitialLang() {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'id' ? 'id' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang)
  const [snowBurst, setSnowBurst] = useState(null)
  const burstIdRef = useRef(0)
  const swapTimerRef = useRef(null)
  const clearTimerRef = useRef(null)

  useEffect(() => {
    document.documentElement.lang = lang
    const meta = translations[lang].meta
    document.title = meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', meta.description)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions).
    }
  }, [lang])

  useEffect(
    () => () => {
      window.clearTimeout(swapTimerRef.current)
      window.clearTimeout(clearTimerRef.current)
    },
    [],
  )

  const setLang = useCallback(
    (next, origin) => {
      if (next !== 'en' && next !== 'id') return
      if (next === lang) return

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        setLangState(next)
        return
      }

      // Launch the flying reindeer from the language toggle button
      window.clearTimeout(swapTimerRef.current)
      window.clearTimeout(clearTimerRef.current)
      burstIdRef.current += 1
      const x = typeof origin?.x === 'number' ? origin.x : window.innerWidth * 0.72
      const y = typeof origin?.y === 'number' ? origin.y : 42
      setSnowBurst({ key: burstIdRef.current, x, y })

      swapTimerRef.current = window.setTimeout(() => {
        setLangState(next)
      }, 260)

      clearTimerRef.current = window.setTimeout(() => {
        setSnowBurst(null)
      }, 2400)
    },
    [lang],
  )

  const toggleLang = useCallback(
    (origin) => {
      setLang(lang === 'en' ? 'id' : 'en', origin)
    },
    [lang, setLang],
  )

  return (
    <LanguageContext.Provider value={{ lang, snowBurst, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
