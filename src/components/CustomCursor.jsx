import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('default')
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const mq = window.matchMedia('(pointer: fine)')
    setEnabled(mq.matches)
    const update = () => setEnabled(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [reducedMotion])

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-custom-cursor')

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let raf

    function onMove(e) {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
    }

    function loop() {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    function onOver(e) {
      const target = e.target.closest('a, button, .project-card, input, textarea, select, [data-cursor-text]')
      if (!target) {
        setMode('default')
        setLabel('')
        return
      }
      if (target.matches('input, textarea, select')) {
        setMode('text')
        setLabel('')
      } else if (target.dataset.cursorText) {
        setMode('label')
        setLabel(target.dataset.cursorText)
      } else {
        setMode('link')
        setLabel('')
      }
    }

    function onOut(e) {
      if (!e.relatedTarget) {
        setMode('default')
        setLabel('')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(loop)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <span ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <span ref={ringRef} className={`custom-cursor-ring custom-cursor-ring--${mode}`} aria-hidden="true">
        {label ? <span className="custom-cursor-ring__label">{label}</span> : null}
      </span>
    </>
  )
}
