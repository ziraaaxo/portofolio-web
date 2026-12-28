import { useEffect, useState } from 'react'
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
  const [lang, setLang] = useState(getInitialLang)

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

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
