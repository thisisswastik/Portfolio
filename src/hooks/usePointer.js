import { useEffect, useRef, useState } from 'react'

/**
 * Tracks the pointer inside an element: absolute pixels, a -0.5..0.5
 * normalised pair for tilt and parallax, and whether it is inside.
 * The ref copy is what animation loops read; state is for re-renders.
 */
export function usePointer(ref) {
  const posRef = useRef({ x: 0, y: 0, active: false })
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    let pending = null

    const commit = () => {
      frame = 0
      if (pending) setPos(pending)
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const next = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
      posRef.current = next
      pending = next
      if (!frame) frame = requestAnimationFrame(commit)
    }

    const onLeave = () => {
      posRef.current = { ...posRef.current, active: false }
      setPos((p) => ({ ...p, active: false }))
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])

  return { pos, posRef }
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}
