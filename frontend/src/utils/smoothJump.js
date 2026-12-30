let fadeTimer = 0
let raf1 = 0
let raf2 = 0
let safetyTimer = 0

function clearJumpTimers() {
  window.clearTimeout(fadeTimer)
  window.clearTimeout(safetyTimer)
  window.cancelAnimationFrame(raf1)
  window.cancelAnimationFrame(raf2)
}

function getDestY(id) {
  const target = document.getElementById(id)
  if (!target) return null
  if (id === 'top') return 0
  const scrollPadding = 88
  const rawTop = target.getBoundingClientRect().top + window.scrollY - scrollPadding
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  return Math.min(maxScroll, Math.max(0, rawTop))
}

function resetJumping() {
  clearJumpTimers()
  delete document.documentElement.dataset.navJumping
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetJumping()
  })
}

/**
 * Clean, fast, bug-free opacity fade-out / fade-in section jump.
 * Pure opacity on <main> (no transform, no slow View Transition snapshots).
 * Includes double-rAF paint settling and a hard safety reset so it can never get stuck invisible.
 */
export function jumpToSection(id, event) {
  const initialDestY = getDestY(id)
  if (initialDestY === null) return

  event?.preventDefault()
  clearJumpTimers()

  const root = document.documentElement

  // Already at this section: make sure page is visible and do nothing else
  if (Math.abs(initialDestY - window.scrollY) < 8) {
    delete root.dataset.navJumping
    return
  }

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    window.dispatchEvent(new CustomEvent('porto:nav-jump', { detail: { targetY: initialDestY } }))
    window.scrollTo({ top: initialDestY, behavior: 'instant' })
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', id === 'top' ? '#top' : `#${id}`)
    }
    window.dispatchEvent(new Event('porto:ambience-sync'))
    delete root.dataset.navJumping
    return
  }

  root.dataset.navJumping = 'true'

  fadeTimer = window.setTimeout(() => {
    const destY = getDestY(id) ?? initialDestY
    window.dispatchEvent(new CustomEvent('porto:nav-jump', { detail: { targetY: destY } }))
    window.scrollTo({ top: destY, behavior: 'instant' })
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', id === 'top' ? '#top' : `#${id}`)
    }
    window.dispatchEvent(new Event('porto:ambience-sync'))

    // Two animation frames ensure target section & dusk palette are painted before fading back in
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        delete root.dataset.navJumping
        window.clearTimeout(safetyTimer)
      })
    })
  }, 165)

  // Hard failsafe so <main> can never stay hidden even if rAF is throttled
  safetyTimer = window.setTimeout(() => {
    resetJumping()
  }, 600)
}
