let fadeTimer = 0
let endTimer = 0

function clearJumpTimers() {
  window.clearTimeout(fadeTimer)
  window.clearTimeout(endTimer)
}

/**
 * Smoothly jump to a section anchor without native long-distance scroll stutter.
 * Short hops use native smooth scroll; distant jumps (e.g. Hero -> Contact)
 * briefly cross-fade, snap directly to target so CSS color-mix/reveals only
 * recalculate once, then glide cleanly back into view.
 */
export function jumpToSection(id, event) {
  const target = document.getElementById(id)
  if (!target) return

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced) return

  const scrollPadding = 88
  const rawTop = target.getBoundingClientRect().top + window.scrollY - scrollPadding
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const destY = id === 'top' ? 0 : Math.min(maxScroll, Math.max(0, rawTop))
  const distance = Math.abs(destY - window.scrollY)

  // Always snap skipped reveals visible before landing
  window.dispatchEvent(new CustomEvent('porto:nav-jump', { detail: { targetY: destY } }))

  // Short distance: native smooth scroll feels great
  if (distance <= window.innerHeight * 1.15) return

  event?.preventDefault()
  clearJumpTimers()

  const root = document.documentElement
  root.dataset.navJumping = 'true'

  fadeTimer = window.setTimeout(() => {
    window.scrollTo({ top: destY, behavior: 'instant' })
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', id === 'top' ? '#top' : `#${id}`)
    }
    // Let the browser paint the settled scroll position & dusk palette once before fading back in
    window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('porto:ambience-sync'))
      delete root.dataset.navJumping
    })
  }, 150)

  endTimer = window.setTimeout(() => {
    delete root.dataset.navJumping
  }, 600)
}
