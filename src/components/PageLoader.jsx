import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => {
      setTimeout(() => setDone(true), 700)
    })
    return () => cancelAnimationFrame(t)
  }, [])

  return (
    <div className={`page-loader ${done ? 'is-done' : ''}`} aria-hidden="true">
      <div className="page-loader__inner">
        <svg className="page-loader__frame" width="72" height="72" viewBox="0 0 72 72" fill="none">
          <rect
            x="4"
            y="4"
            width="64"
            height="64"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
            className="page-loader__frame-rect"
          />
        </svg>
        <span className="page-loader__word">Meridian</span>
        <span className="page-loader__line" />
      </div>
    </div>
  )
}
