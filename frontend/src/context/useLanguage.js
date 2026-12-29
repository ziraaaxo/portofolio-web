import { createContext, useContext } from 'react'
import { translations } from '../data/portfolio'

export const LanguageContext = createContext({
  lang: 'en',
  langTransition: null,
  setLang: () => {},
  toggleLang: () => {},
})

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  return {
    ...ctx,
    t: translations[ctx.lang] ?? translations.en,
  }
}
