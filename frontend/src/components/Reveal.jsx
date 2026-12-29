import { useEffect, useRef, useState } from 'react'

// Adds a gentle fade/slide-in once the element scrolls into view.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -16px 0px' },
    )
    observer.observe(node)

    const onNavJump = (e) => {
      const targetY = e.detail?.targetY
      if (typeof targetY !== 'number') return
      const rectTop = node.getBoundingClientRect().top + window.scrollY
      if (rectTop <= targetY + window.innerHeight * 0.95) {
        setVisible(true)
        observer.disconnect()
      }
    }
    window.addEventListener('porto:nav-jump', onNavJump)

    return () => {
      observer.disconnect()
      window.removeEventListener('porto:nav-jump', onNavJump)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
