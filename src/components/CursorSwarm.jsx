import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePointer'

/**
 * The hero backdrop: a drifting node field where nearby nodes link up and the
 * pointer both pulls links toward itself and pushes nodes out of the way.
 * Plain canvas on purpose. No library needs to ship for this.
 */
export function CursorSwarm({ pointer, className = '' }) {
  const canvasRef = useRef(null)
  const pointerRef = useRef(pointer)
  const reduced = usePrefersReducedMotion()

  pointerRef.current = pointer

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const host = canvas.parentElement
    const LINK = 138
    const POINTER_LINK = 200
    const INK = '242, 238, 231'
    const EMBER = '255, 77, 28'

    let width = 0
    let height = 0
    let dpr = 1
    let nodes = []
    let frame = null
    let visible = true

    const build = () => {
      const density = width < 720 ? 15000 : 9800
      const count = Math.max(28, Math.min(width < 720 ? 84 : 190, Math.round((width * height) / density)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.7,
        hot: Math.random() < 0.15,
      }))
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
      if (reduced) drawStill()
    }

    const drawStill = () => {
      ctx.clearRect(0, 0, width, height)
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.hot ? `rgba(${EMBER},0.7)` : `rgba(${INK},0.42)`
        ctx.fill()
      }
    }

    const step = () => {
      if (!visible) {
        frame = null
        return
      }
      const p = pointerRef.current || { x: -9999, y: -9999, active: false }
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -24) n.x = width + 24
        if (n.x > width + 24) n.x = -24
        if (n.y < -24) n.y = height + 24
        if (n.y > height + 24) n.y = -24

        if (p.active) {
          const dx = n.x - p.x
          const dy = n.y - p.y
          const d = Math.hypot(dx, dy)
          if (d < 130 && d > 0.5) {
            const push = ((130 - d) / 130) * 0.5
            n.x += (dx / d) * push
            n.y += (dy / d) * push
          }
        }
      }

      // proximity links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          if (dx > LINK || dx < -LINK || dy > LINK || dy < -LINK) continue
          const d = Math.hypot(dx, dy)
          if (d > LINK) continue
          ctx.strokeStyle = `rgba(${INK},${((1 - d / LINK) * 0.3).toFixed(3)})`
          ctx.lineWidth = 0.7
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // links to the cursor, in ember
      if (p.active) {
        for (const n of nodes) {
          const dx = n.x - p.x
          const dy = n.y - p.y
          const d = Math.hypot(dx, dy)
          if (d > POINTER_LINK) continue
          ctx.strokeStyle = `rgba(${EMBER},${((1 - d / POINTER_LINK) * 0.5).toFixed(3)})`
          ctx.lineWidth = 0.85
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
        }
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 120)
        glow.addColorStop(0, 'rgba(255,77,28,0.16)')
        glow.addColorStop(1, 'rgba(255,77,28,0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, 120, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const n of nodes) {
        if (n.hot) {
          ctx.shadowBlur = 9
          ctx.shadowColor = `rgba(${EMBER},0.7)`
          ctx.fillStyle = `rgba(${EMBER},0.92)`
        } else {
          ctx.shadowBlur = 0
          ctx.fillStyle = `rgba(${INK},0.7)`
        }
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0

      frame = requestAnimationFrame(step)
    }

    const start = () => {
      if (reduced) {
        drawStill()
        return
      }
      if (frame === null) frame = requestAnimationFrame(step)
    }

    const stop = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
        frame = null
      }
    }

    resize()
    start()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting
          if (visible) start()
          else stop()
        })
      },
      { threshold: 0 },
    )
    observer.observe(host)

    const onVisibility = () => {
      visible = !document.hidden
      if (visible) start()
      else stop()
    }
    document.addEventListener('visibilitychange', onVisibility)

    let resizeTimer = null
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(resize, 180)
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      clearTimeout(resizeTimer)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
