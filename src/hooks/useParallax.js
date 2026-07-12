import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js'

export function useParallax(factor = 0.08, maxShift = 32) {
  const ref = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let ticking = false

    function update() {
      const rect = el.getBoundingClientRect()
      const raw = rect.top * factor
      const clamped = Math.max(-maxShift, Math.min(maxShift, raw))
      el.style.transform = `translate3d(0, ${clamped}px, 0)`
      ticking = false
    }

    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [factor, maxShift, reducedMotion])

  return ref
}
