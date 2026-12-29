import { useCallback, useEffect, useRef, useState } from 'react'
import matahariImg from '../assets/matahari.png'
import { useAmbience } from '../context/useAmbience'
import { useLanguage } from '../context/useLanguage'

const IDLE_HIDE_MS = 2200

export default function SunSlider() {
  const { mode, manualValue, setManual, resetAuto } = useAmbience()
  const { t } = useLanguage()
  const { ui } = t
  const trackRef = useRef(null)
  const draggingRef = useRef(false)
  const hideTimerRef = useRef(null)

  const [shown, setShown] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [isHorizontal, setIsHorizontal] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 960px)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 960px)')
    if (!mq) return undefined
    const onChange = (e) => setIsHorizontal(e.matches)
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    }
    mq.addListener?.(onChange)
    return () => mq.removeListener?.(onChange)
  }, [])

  const scheduleHide = useCallback(() => {
    window.clearTimeout(hideTimerRef.current)
    hideTimerRef.current = window.setTimeout(() => {
      setShown(false)
    }, IDLE_HIDE_MS)
  }, [])

  const reveal = useCallback(() => {
    setShown(true)
    scheduleHide()
  }, [scheduleHide])

  useEffect(() => {
    const onScroll = () => reveal()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(hideTimerRef.current)
    }
  }, [reveal])

  const updateFromPointer = (clientX, clientY) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return
    const horizontal = rect.width > rect.height
    const ratio = horizontal ? (clientX - rect.left) / rect.width : (clientY - rect.top) / rect.height
    setManual(Math.min(1, Math.max(0, ratio)))
  }

  const onPointerDown = (e) => {
    draggingRef.current = true
    setDragging(true)
    reveal()
    e.currentTarget.setPointerCapture?.(e.pointerId)
    updateFromPointer(e.clientX, e.clientY)
  }

  const onPointerMove = (e) => {
    if (!draggingRef.current) return
    reveal()
    updateFromPointer(e.clientX, e.clientY)
  }

  const onPointerUp = (e) => {
    draggingRef.current = false
    setDragging(false)
    e.currentTarget.releasePointerCapture?.(e.pointerId)
    scheduleHide()
  }

  const onKeyDown = (e) => {
    const current =
      mode === 'manual'
        ? manualValue
        : parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dusk-p')) || 0
    const step = e.shiftKey ? 0.15 : 0.08
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      reveal()
      setManual(current + step)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      reveal()
      setManual(current - step)
    } else if (e.key === 'Home') {
      e.preventDefault()
      reveal()
      setManual(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      reveal()
      setManual(1)
    } else if (e.key === 'Escape' && mode === 'manual') {
      e.preventDefault()
      resetAuto()
      scheduleHide()
    }
  }

  const isLocked = mode === 'manual'
  const isVisible = shown || hovered || focused || dragging

  return (
    <div
      className="sun-rail-zone"
      onMouseEnter={() => {
        setHovered(true)
        reveal()
      }}
      onMouseLeave={() => {
        setHovered(false)
        scheduleHide()
      }}
    >
      <aside
        className={`sun-rail ${isLocked ? 'is-locked' : ''} ${isVisible ? 'is-visible' : ''}`}
        aria-label={ui.sliderAria}
      >
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label={ui.sliderAria}
          aria-orientation={isHorizontal ? 'horizontal' : 'vertical'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={isLocked ? Math.round(manualValue * 100) : undefined}
          aria-valuetext={isLocked ? `${Math.round(manualValue * 100)}%` : ui.sliderAuto}
          title={isLocked ? ui.sliderLockedTitle : ui.sliderAria}
          className="sun-rail__track"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onFocus={() => {
            setFocused(true)
            reveal()
          }}
          onBlur={() => {
            setFocused(false)
            scheduleHide()
          }}
          onKeyDown={onKeyDown}
        >
          <span className="sun-rail__sky" aria-hidden="true" />
          <span className="sun-rail__line" aria-hidden="true" />
          <span className="sun-rail__star sun-rail__star--a" aria-hidden="true" />
          <span className="sun-rail__star sun-rail__star--b" aria-hidden="true" />
          <span className="sun-rail__star sun-rail__star--c" aria-hidden="true" />
          <span className="sun-rail__thumb-slot" aria-hidden="true">
            <span className="sun-rail__thumb">
              <img src={matahariImg} alt="" width="30" height="30" draggable="false" />
            </span>
          </span>
        </div>

        {isLocked && (
          <button
            type="button"
            className="sun-rail__auto mono"
            onClick={() => {
              resetAuto()
              scheduleHide()
            }}
            onFocus={() => {
              setFocused(true)
              reveal()
            }}
            onBlur={() => {
              setFocused(false)
              scheduleHide()
            }}
            title={ui.sliderAutoTitle}
            aria-label={ui.sliderAutoTitle}
          >
            ↺ {ui.sliderAuto}
          </button>
        )}
      </aside>
    </div>
  )
}
