import { useCallback, useRef } from 'react'

/**
 * Subtle magnetic cursor attraction for primary CTA buttons (desktop fine-pointer only).
 * Zero React re-renders; updates transform directly and respects prefers-reduced-motion.
 */
export function useMagnetic(strength = 0.22, maxOffset = 8) {
  const ref = useRef(null)

  const onPointerMove = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
      const cx = Math.max(-maxOffset, Math.min(maxOffset, dx))
      const cy = Math.max(-maxOffset, Math.min(maxOffset, dy))
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
    },
    [strength, maxOffset],
  )

  const onPointerLeave = useCallback(() => {
    const el = ref.current
    if (el) el.style.transform = ''
  }, [])

  return { ref, onPointerMove, onPointerLeave }
}
