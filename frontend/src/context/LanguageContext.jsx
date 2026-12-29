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
  const [langTransition, setLangTransition] = useState(null)
  const seqRef = useRef(0)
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
      delete document.documentElement.dataset.langSwitching
    },
    [],
  )

  const setLang = useCallback(
    (next) => {
      if (next !== 'en' && next !== 'id') return
      if (next === lang) return

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        setLangState(next)
        return
      }

      // Trigger a calm page-turn mist sheen + content fade + locale indicator
      window.clearTimeout(swapTimerRef.current)
      window.clearTimeout(clearTimerRef.current)
      seqRef.current += 1
      document.documentElement.dataset.langSwitching = 'true'
      setLangTransition({
        key: seqRef.current,
        target: next,
        direction: next === 'id' ? 'forward' : 'back',
      })

      swapTimerRef.current = window.setTimeout(() => {
        setLangState(next)
        delete document.documentElement.dataset.langSwitching
      }, 210)

      clearTimerRef.current = window.setTimeout(() => {
        setLangTransition(null)
      }, 1150)
    },
    [lang],
  )

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'id' : 'en')
  }, [lang, setLang])

  return (
    <LanguageContext.Provider value={{ lang, langTransition, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
