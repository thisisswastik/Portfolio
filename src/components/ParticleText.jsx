import { useEffect, useRef } from 'react'

/**
 * The hero headline, rebuilt out of dots.
 *
 * The real text stays in the DOM (screen readers, search engines, no-JS), and a
 * canvas laid over it samples those glyphs pixel by pixel. Every sampled point
 * becomes a dot that flies in from around the edge and settles onto the
 * letterform; the pointer shoves the dots aside and they spring back.
 *
 * The outlined second line is sampled on a finer grid so it still reads as an
 * outline instead of smearing into the solid line above it.
 *
 * Plain canvas, no library. prefers-reduced-motion gets the plain text and no
 * canvas at all.
 */

const TAU = Math.PI * 2
const INK = '242, 238, 231'
const EMBER = '255, 77, 28'
const ALPHA_STEPS = 6

export function ParticleText({ targetRef, reduced, onReady, className = '' }) {
  const canvasRef = useRef(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    const host = targetRef.current
    if (!canvas || !host) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = null
    let visible = true
    let particles = []
    let width = 0
    let height = 0
    let hostW = 0
    let hostH = 0
    let pad = 0
    let dpr = 1
    let gap = 4
    let clock = 0
    let last = 0
    let ghostAlpha = 0.14
    let ghostFill = 0.08
    let lineSpecs = []
    let dead = false

    const pointer = { x: -9999, y: -9999, active: false }

    const inkBuckets = Array.from({ length: ALPHA_STEPS }, () => [])
    const hotBuckets = Array.from({ length: ALPHA_STEPS }, () => [])

    const measureLines = (octx) => {
      const spans = Array.from(host.children).filter((el) => el.tagName === 'SPAN')
      const lines = []
      for (const span of spans) {
        const cs = getComputedStyle(span)
        const raw = (span.textContent || '').trim()
        if (!raw) continue
        const text = cs.textTransform === 'uppercase' ? raw.toUpperCase() : raw
        const fontSize = parseFloat(cs.fontSize) || 16
        const lineHeight = parseFloat(cs.lineHeight) || fontSize
        octx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        if ('letterSpacing' in octx) octx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing
        const metrics = octx.measureText(text)
        const ascent = metrics.fontBoundingBoxAscent || fontSize * 0.8
        const descent = metrics.fontBoundingBoxDescent || fontSize * 0.2
        const baseline = pad + span.offsetTop + (lineHeight - (ascent + descent)) / 2 + ascent
        const strokeWidth = parseFloat(cs.webkitTextStrokeWidth) || 0
        const hollow = strokeWidth > 0 && (cs.color === 'rgba(0, 0, 0, 0)' || cs.color === 'transparent')
        lines.push({
          text,
          x: pad + span.offsetLeft,
          baseline,
          font: octx.font,
          tracking: cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing,
          fontSize,
          strokeWidth,
          hollow,
          ascent,
          descent,
          boxWidth: metrics.width,
        })
      }
      return lines
    }

    // walk the glyph's own edge and keep points at least `spacing` apart, so an
    // outlined line is one even ring of dots instead of a grid that catches the
    // stroke in patches
    const contourPoints = (data, offW, offH, bx0, by0, bx1, by1, spacing) => {
      const at = (x, y) => (x < 0 || y < 0 || x >= offW || y >= offH ? 0 : data[(y * offW + x) * 4 + 3])
      const solid = (x, y) => at(x, y) > 96
      const r = Math.max(1, Math.round(spacing * 0.5))
      const edge = []
      for (let y = by0; y < by1; y++) {
        for (let x = bx0; x < bx1; x++) {
          if (!solid(x, y)) continue
          if (!solid(x - r, y) || !solid(x + r, y) || !solid(x, y - r) || !solid(x, y + r)) edge.push(x, y)
        }
      }
      const n = edge.length / 2
      if (!n) return []
      const cell = spacing
      const cols = Math.ceil(offW / cell) + 2
      const rows = Math.ceil(offH / cell) + 2
      const grid = new Int32Array(cols * rows).fill(-1)
      const out = []
      const order = new Array(n)
      for (let i = 0; i < n; i++) order[i] = i
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = order[i]
        order[i] = order[j]
        order[j] = tmp
      }
      const s2 = spacing * spacing
      for (const idx of order) {
        const x = edge[idx * 2]
        const y = edge[idx * 2 + 1]
        const gx = Math.floor(x / cell) + 1
        const gy = Math.floor(y / cell) + 1
        let ok = true
        for (let yy = gy - 1; yy <= gy + 1 && ok; yy++) {
          for (let xx = gx - 1; xx <= gx + 1; xx++) {
            const k = grid[yy * cols + xx]
            if (k < 0) continue
            const dx = x - out[k * 2]
            const dy = y - out[k * 2 + 1]
            if (dx * dx + dy * dy < s2) {
              ok = false
              break
            }
          }
        }
        if (!ok) continue
        grid[gy * cols + gx] = out.length / 2
        out.push(x, y)
      }
      return out
    }

    const build = () => {
      hostW = host.offsetWidth
      hostH = host.offsetHeight
      if (!hostW || !hostH) return false

      // the display type overflows its line box, so the canvas has to be bigger
      // than the headline box or the tops of the letters lose their dots
      const firstSpan = Array.from(host.children).find((el) => el.tagName === 'SPAN')
      const probeSize = firstSpan ? parseFloat(getComputedStyle(firstSpan).fontSize) || 16 : 16
      pad = Math.ceil(probeSize * 0.45)

      width = hostW + pad * 2
      height = hostH + pad * 2
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      canvas.style.position = 'absolute'
      canvas.style.left = `${-pad}px`
      canvas.style.top = `${-pad}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = canvas.width
      off.height = canvas.height
      const octx = off.getContext('2d')
      if (!octx) return false
      octx.setTransform(dpr, 0, 0, dpr, 0, 0)
      octx.textBaseline = 'alphabetic'
      octx.fillStyle = '#fff'
      octx.strokeStyle = '#fff'

      const lines = measureLines(octx)
      if (!lines.length) return false
      lineSpecs = lines

      const smallest = Math.min(...lines.map((l) => l.fontSize))
      // phones: the outlined line smears into the solid one, so make it solid dots
      const narrow = smallest < 80
      if (narrow) for (const line of lines) line.hollow = false
      // small type needs a coarser grid or the dots merge into a smear
      gap = narrow
        ? Math.max(2.9, Math.min(4.2, smallest * 0.055))
        : Math.max(2.3, Math.min(4.4, smallest * 0.022))
      // small type needs more of the letterform left showing to stay a word
      ghostFill = narrow ? 0.1 : 0
      // the DOM text is there for screen readers only; the canvas draws the
      // faint fill itself so it can never drift out of register with the dots
      ghostAlpha = 0.001
      const maxCount = hostW < 720 ? 3400 : 4800

      let groups = []

      // grow the grid if the headline would cost too many dots
      for (let attempt = 0; attempt < 4; attempt++) {
        octx.clearRect(0, 0, width, height)
        for (const line of lines) octx.fillText(line.text, line.x, line.baseline)

        const data = octx.getImageData(0, 0, off.width, off.height).data
        groups = []
        let total = 0

        for (const line of lines) {
          const x0 = Math.max(0, Math.floor(line.x * dpr))
          const x1 = Math.min(off.width, Math.ceil((line.x + line.boxWidth) * dpr))
          const y0 = Math.max(0, Math.floor((line.baseline - line.ascent) * dpr))
          const y1 = Math.min(off.height, Math.ceil((line.baseline + line.descent) * dpr))
          if (line.hollow) {
            const spacing = Math.max(2.4, gap * dpr)
            const points = contourPoints(data, off.width, off.height, x0, y0, x1, y1, spacing)
            total += points.length / 2
            groups.push({ points, step: spacing, hollow: true })
            continue
          }
          const step = Math.max(2, Math.round(gap * dpr))
          const points = []
          for (let gy = y0; gy < y1; gy += step) {
            for (let gx = x0; gx < x1; gx += step) {
              if (data[(gy * off.width + gx) * 4 + 3] > 96) {
                points.push(gx, gy)
                total++
              }
            }
          }
          // the grid starts on the glyph box, so it can stop a step short of the
          // edge; the ring closes that gap and sharpens the letterform
          const ring = contourPoints(data, off.width, off.height, x0, y0, x1, y1, Math.max(2, gap * dpr))
          const near2 = (step * 0.55) ** 2
          for (let i = 0; i < ring.length; i += 2) {
            let near = false
            for (let j = 0; j < points.length; j += 2) {
              const dx = ring[i] - points[j]
              const dy = ring[i + 1] - points[j + 1]
              if (dx * dx + dy * dy < near2) {
                near = true
                break
              }
            }
            if (!near) {
              points.push(ring[i], ring[i + 1])
              total++
            }
          }
          groups.push({ points, step, hollow: false })
        }

        if (total <= maxCount) break
        gap *= 1.16
      }

      const flat = groups.flatMap((g) => g.points)
      if (!flat.length) return false

      const total = flat.length / 2
      const keep = total > maxCount ? maxCount / total : 1
      const cx = width / 2
      const cy = height / 2
      const reach = Math.max(width, height) * 0.62

      const next = []
      for (const group of groups) {
        const spacing = group.step / dpr
        for (let i = 0; i < group.points.length; i += 2) {
          if (keep < 1 && Math.random() > keep) continue
          const px = (group.points[i] + (Math.random() - 0.5) * group.step * 0.5) / dpr
          const py = (group.points[i + 1] + (Math.random() - 0.5) * group.step * 0.5) / dpr
          const angle = Math.random() * TAU
          const dist = reach * (0.65 + Math.random() * 1.1)
          const scale = group.hollow ? 0.3 : narrow ? 0.34 : 0.26
          const size = spacing * (scale + Math.random() * 0.08)
          next.push({
            hx: px,
            hy: py,
            x: cx + Math.cos(angle) * dist * 1.35,
            y: cy + Math.sin(angle) * dist,
            vx: 0,
            vy: 0,
            r: Math.max(0.45, size),
            hot: Math.random() < 0.05,
            delay: Math.random() * 240 + (px / Math.max(1, width)) * 320,
            alpha: 0,
            born: 0,
            tw: Math.random() * TAU,
          })
        }
      }

      particles = next
      clock = 0
      last = 0
      if (onReadyRef.current) onReadyRef.current(ghostAlpha)
      return true
    }

    const draw = (dt) => {
      const f = Math.min(dt, 34) / 16.667
      clock += dt
      const R = gap * 17
      const R2 = R * R
      const t = clock
      // frame-rate independent approach to the rest position: no spring, so the
      // field always comes to a dead stop instead of ringing
      const ease = 1 - Math.pow(0.84, f)

      ctx.clearRect(0, 0, width, height)

      if (ghostFill > 0) {
        ctx.fillStyle = `rgba(${INK},${ghostFill})`
        for (const line of lineSpecs) {
          ctx.font = line.font
          // the fill has to carry the same tracking the dots were sampled with,
          // or it drifts wider than the dot field and shows at the right edge
          if ('letterSpacing' in ctx) ctx.letterSpacing = line.tracking
          ctx.fillText(line.text, line.x, line.baseline)
        }
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
      }

      for (const list of inkBuckets) list.length = 0
      for (const list of hotBuckets) list.length = 0

      for (const p of particles) {
        if (t < p.delay) continue
        if (p.born === 0) p.born = t
        const age = t - p.born
        p.alpha = age < 300 ? age / 300 : 1

        let tx = p.hx
        let ty = p.hy

        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const push = (1 - d / R) ** 2 * 34
            tx += (dx / d) * push
            ty += (dy / d) * push
          }
        }

        p.x += (tx - p.x) * ease
        p.y += (ty - p.y) * ease

        let a = p.alpha
        if (p.hot) a *= 0.82 + 0.18 * Math.sin(t * 0.0026 + p.tw)
        if (a <= 0.04) continue

        const bucket = Math.min(ALPHA_STEPS - 1, Math.max(0, Math.round(a * (ALPHA_STEPS - 1))))
        if (p.hot) hotBuckets[bucket].push(p)
        else inkBuckets[bucket].push(p)
      }

      for (let b = 0; b < ALPHA_STEPS; b++) {
        const alpha = (b + 1) / ALPHA_STEPS
        const ink = inkBuckets[b]
        if (ink.length) {
          ctx.fillStyle = `rgba(${INK},${(alpha * 0.96).toFixed(3)})`
          ctx.beginPath()
          for (const p of ink) {
            ctx.moveTo(p.x + p.r, p.y)
            ctx.arc(p.x, p.y, p.r, 0, TAU)
          }
          ctx.fill()
        }
        const hot = hotBuckets[b]
        if (hot.length) {
          ctx.fillStyle = `rgba(${EMBER},${(alpha * 0.95).toFixed(3)})`
          ctx.beginPath()
          for (const p of hot) {
            ctx.moveTo(p.x + p.r, p.y)
            ctx.arc(p.x, p.y, p.r, 0, TAU)
          }
          ctx.fill()
        }
      }
    }

    const step = (now) => {
      frame = null
      if (dead || !visible) return
      const dt = last ? now - last : 16.7
      last = now
      draw(dt)
      frame = requestAnimationFrame(step)
    }

    const start = () => {
      if (dead || frame !== null || !visible) return
      last = 0
      frame = requestAnimationFrame(step)
    }

    const stop = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame)
        frame = null
      }
    }

    const rebuild = () => {
      if (dead) return
      if (build()) start()
    }

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.x = ((e.clientX - rect.left) / rect.width) * hostW + pad
      pointer.y = ((e.clientY - rect.top) / rect.height) * hostH + pad
      pointer.active = true
    }
    const onPointerLeave = () => {
      pointer.active = false
    }

    let kickoff = null
    const begin = () => {
      kickoff = setTimeout(rebuild, 60)
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(begin)
      // never wait on a slow font forever
      setTimeout(() => {
        if (!particles.length) rebuild()
      }, 1400)
    } else {
      begin()
    }

    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting
          if (visible) start()
          else stop()
        }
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
      resizeTimer = setTimeout(rebuild, 200)
    }
    window.addEventListener('resize', onResize)

    return () => {
      dead = true
      stop()
      clearTimeout(kickoff)
      clearTimeout(resizeTimer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reduced, targetRef])

  if (reduced) return null
  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
