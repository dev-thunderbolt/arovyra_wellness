import { useEffect, useRef } from 'react'

export function useScrollHeader(threshold = 60) {
  const headerRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const onScroll = () => {
      const scrolled = window.scrollY > threshold
      el.style.background        = scrolled ? 'rgba(11,11,13,0.96)' : 'transparent'
      el.style.borderBottom      = scrolled ? '1px solid rgba(212,175,55,0.12)' : '1px solid transparent'
      el.style.backdropFilter    = scrolled ? 'blur(16px)' : 'none'
      el.style.webkitBackdropFilter = scrolled ? 'blur(16px)' : 'none'
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return headerRef
}
