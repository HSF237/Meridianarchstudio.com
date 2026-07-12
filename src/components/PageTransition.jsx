import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

const EXIT_MS = 220

export default function PageTransition({ children }) {
  const location = useLocation()
  const reducedMotion = usePrefersReducedMotion()
  const [display, setDisplay] = useState({ key: location.pathname, node: children })
  const [phase, setPhase] = useState('enter')
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) {
      setDisplay({ key: location.pathname, node: children })
      setPhase('enter')
      return
    }

    if (location.pathname === display.key) {
      setDisplay((d) => ({ ...d, node: children }))
      return
    }

    setPhase('exit')
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setDisplay({ key: location.pathname, node: children })
      setPhase('enter')
    }, EXIT_MS)

    return () => clearTimeout(timeoutRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  return <div className={`page-transition page-transition--${phase}`}>{display.node}</div>
}
