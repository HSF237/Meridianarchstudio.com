import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

const DURATION = 1400

export default function CountUp({ value, className = '' }) {
  const match = /^(\d+)(.*)$/.exec(String(value).trim())
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''

  const ref = useRef(null)
  const [display, setDisplay] = useState(target === null ? value : '0' + suffix)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (target === null) return
    if (reducedMotion) {
      setDisplay(target + suffix)
      return
    }

    const el = ref.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const start = performance.now()

        function tick(now) {
          const progress = Math.min((now - start) / DURATION, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplay(Math.round(eased * target) + suffix)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, reducedMotion])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
