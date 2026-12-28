import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Button } from './ui/button'
import { CursorSwarm } from './CursorSwarm'
import { RobotSwarm } from './RobotSwarm'
import { Marquee } from './Marquee'
import { usePointer } from '../hooks/usePointer'
import { profile, quickFacts } from '../data/content'

export function Hero() {
  const sectionRef = useRef(null)
  const { pos, posRef } = usePointer(sectionRef)
  const lastMove = useRef(0)
  const headlineRef = useRef(null)
  const [ghost, setGhost] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (pos.active) lastMove.current = performance.now()
  }, [pos])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 90, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 90, damping: 18 })
  const shiftX = useSpring(useTransform(mx, [-0.5, 0.5], [10, -10]), { stiffness: 70, damping: 20 })
  const shiftY = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 70, damping: 20 })

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={onMove}
      className="relative isolate overflow-hidden pt-32 sm:pt-36"
    >
      <CursorSwarm
        pointer={pos}
        className="absolute inset-0 -z-10 h-full w-full opacity-95 [mask-image:radial-gradient(120%_100%_at_45%_35%,#000_45%,transparent_100%)]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(242,238,231,0.06)_1px,transparent_1px)] bg-[length:calc(100%/6)_100%] [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />
      <RobotSwarm pointerRef={posRef} lastMoveRef={lastMove} containerRef={sectionRef} />

      <div className="relative z-20 mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              AI/ML engineer, IIIT Sri City, class of 2027
            </motion.p>

            <div className="relative">
            <motion.h1
              ref={headlineRef}
              style={{
                ...(reduced ? {} : { rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 900 }),
                opacity: ghost || 1,
              }}
              className="relative font-display text-[clamp(3.4rem,12.6vw,10.6rem)] uppercase leading-[0.86] tracking-[-0.01em] transition-opacity duration-700"
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {profile.first}
              </motion.span>
              <motion.span
                className="block text-transparent [-webkit-text-stroke:1.4px_rgba(242,238,231,0.55)]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {profile.last}
              </motion.span>
            </motion.h1>
            {!reduced && (
              <motion.div
                aria-hidden="true"
                style={{ rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 900 }}
                className="pointer-events-none absolute inset-0"
              >
                <ParticleText
                  targetRef={headlineRef}
                  reduced={reduced}
                  onReady={setGhost}
                  className="block h-full w-full"
                />
              </motion.div>
            )}
            </div>

            <div className="mt-9 max-w-[58ch] space-y-4 text-[15px] leading-relaxed text-white/70 sm:text-[16.5px]">
              <p>{profile.lede[0]}</p>
              <p>{profile.lede[1]}</p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#work" variant="solid">
                See the work
                <ArrowDownRight className="h-4 w-4" />
              </Button>
              <Button href={`mailto:${profile.email}`}>Say hello</Button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-1.5 px-2 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-mute transition-colors hover:text-bone"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-10 lg:pt-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="border-t border-white/15 pt-5"
            >
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                {profile.availability}
              </p>
              <dl className="space-y-4">
                {quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35">{fact.label}</dt>
                    <dd className="mt-1 text-[13.5px] leading-snug text-white/75">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/10 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
          <span>Scroll</span>
          <span className="hidden sm:inline">Each one shaped by whatever its problem needed</span>
          <span className="text-ember">2026</span>
        </div>
      </div>

      <Marquee />
    </section>
  )
}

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
    let dpr = 1
    let gap = 4
    let clock = 0
    let last = 0
    let ghostAlpha = 0.14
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
        const baseline = span.offsetTop + (lineHeight - (ascent + descent)) / 2 + ascent
        const strokeWidth = parseFloat(cs.webkitTextStrokeWidth) || 0
        const hollow = strokeWidth > 0 && (cs.color === 'rgba(0, 0, 0, 0)' || cs.color === 'transparent')
        lines.push({
          text,
          x: span.offsetLeft,
          baseline,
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

    const build = () => {
      const w = host.offsetWidth
      const h = host.offsetHeight
      if (!w || !h) return false

      width = w
      height = h
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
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

      const smallest = Math.min(...lines.map((l) => l.fontSize))
      gap = Math.max(2.3, Math.min(4.4, smallest * 0.022))
      // small type needs more of the real letterform left showing to stay legible
      ghostAlpha = smallest < 80 ? 0.3 : 0.14
      const maxCount = width < 720 ? 3400 : 4800

      let groups = []

      // grow the grid if the headline would cost too many dots
      for (let attempt = 0; attempt < 4; attempt++) {
        octx.clearRect(0, 0, width, height)
        for (const line of lines) {
          if (line.hollow) {
            octx.lineWidth = Math.max(line.strokeWidth * 1.7, gap * 1.45)
            octx.strokeText(line.text, line.x, line.baseline)
          } else {
            octx.fillText(line.text, line.x, line.baseline)
          }
        }

        const data = octx.getImageData(0, 0, off.width, off.height).data
        groups = []
        let total = 0

        for (const line of lines) {
          const stepCss = line.hollow ? Math.max(1.9, gap * 0.6) : gap
          const step = Math.max(2, Math.round(stepCss * dpr))
          const x0 = Math.max(0, Math.floor(line.x * dpr))
          const x1 = Math.min(off.width, Math.ceil((line.x + line.boxWidth) * dpr))
          const y0 = Math.max(0, Math.floor((line.baseline - line.ascent) * dpr))
          const y1 = Math.min(off.height, Math.ceil((line.baseline + line.descent) * dpr))
          const points = []
          for (let gy = y0; gy < y1; gy += step) {
            for (let gx = x0; gx < x1; gx += step) {
              if (data[(gy * off.width + gx) * 4 + 3] > 96) {
                points.push(gx, gy)
                total++
              }
            }
          }
          groups.push({ points, step, hollow: line.hollow })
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
          const size = group.hollow ? spacing * (0.3 + Math.random() * 0.1) : spacing * (0.2 + Math.random() * 0.08)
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
      const k = 0.0135 * f
      const damp = Math.pow(0.905, f)
      const maxSpeed = 21 * f
      const R = gap * 17
      const R2 = R * R
      const t = clock

      ctx.clearRect(0, 0, width, height)

      for (const list of inkBuckets) list.length = 0
      for (const list of hotBuckets) list.length = 0

      for (const p of particles) {
        if (t < p.delay) continue
        if (p.born === 0) p.born = t
        const age = t - p.born
        p.alpha = age < 320 ? age / 320 : 1

        // a slow travelling swell keeps the field breathing once it has landed
        const swell = Math.sin(t * 0.0011 + p.hx * 0.013) * 0.85

        p.vx += (p.hx + swell - p.x) * k
        p.vy += (p.hy - p.y) * k

        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const push = (1 - d / R) ** 2 * 2.9 * f
            p.vx += (dx / d) * push
            p.vy += (dy / d) * push
          }
        }

        p.vx *= damp
        p.vy *= damp

        const speed = Math.hypot(p.vx, p.vy)
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed
          p.vy = (p.vy / speed) * maxSpeed
        }

        p.x += p.vx
        p.y += p.vy

        let a = p.alpha
        if (p.hot) a *= 0.62 + 0.38 * Math.sin(t * 0.0026 + p.tw)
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
      pointer.x = ((e.clientX - rect.left) / rect.width) * width
      pointer.y = ((e.clientY - rect.top) / rect.height) * height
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
