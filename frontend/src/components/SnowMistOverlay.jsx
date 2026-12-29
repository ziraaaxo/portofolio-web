import { useLanguage } from '../context/useLanguage'
import { IconGlobe } from './Icons'

const LOCALE_META = {
  en: { code: 'EN', label: 'English' },
  id: { code: 'ID', label: 'Bahasa Indonesia' },
}

export default function SnowMistOverlay() {
  const { langTransition } = useLanguage()

  if (!langTransition) return null

  const meta = LOCALE_META[langTransition.target] ?? LOCALE_META.en

  return (
    <div
      key={langTransition.key}
      className={`lang-wipe is-${langTransition.direction}`}
      aria-hidden="true"
    >
      <div className="lang-wipe__sheen" />
      <div className="lang-wipe__badge">
        <IconGlobe />
        <span className="lang-wipe__code mono">{meta.code}</span>
        <span className="lang-wipe__sep" />
        <span className="lang-wipe__label">{meta.label}</span>
        <span className="lang-wipe__bar" />
      </div>
    </div>
  )
}
