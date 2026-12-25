import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/**
 * A crew of robots stationed in the empty right-hand band of the hero.
 *
 * They stand where they are and watch: the head swings and the eyes slide
 * toward the pointer, and once the pointer has been still for a moment each
 * one starts glancing around on its own rhythm, blinking as it goes.
 *
 * They also wave. One quick, eager wave when the page first paints, staggered
 * so they never move in lockstep, leader last; a wave from whoever the pointer
 * comes close to; and the odd single wave when things go quiet. Clicking makes
 * the crew hop.
 */
const CREW = [
  { left: '63%', top: '54%', size: 132, accent: true, phase: 0.0 },
  { left: '73%', top: '66%', size: 58, accent: false, phase: 1.7 },
  { left: '79%', top: '53%', size: 42, accent: false, phase: 3.1 },
  { left: '85%', top: '65%', size: 30, accent: false, phase: 4.4 },
]

const IDLE_AFTER = 1500
const WAVE_MS = 1150
const WAVE_COOLDOWN = 4600
const REACH = 165
const IDLE_WAVE_GAP = 9000

function easeInOut(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2
}

function Robot({ config, index, pointerRef, lastMoveRef, hopValue }) {
  const { left, top, size, accent, phase } = config
  const anchor = useRef(null)

  const head = useSpring(0, { stiffness: 120, damping: 15, mass: 0.6 })
  const eyeX = useSpring(0, { stiffness: 240, damping: 20 })
  const eyeY = useSpring(0, { stiffness: 240, damping: 20 })
  const lift = useSpring(0, { stiffness: 150, damping: 16 })
  const scale = useSpring(1, { stiffness: 170, damping: 18 })
  const lid = useSpring(1, { stiffness: 320, damping: 26 })
  const bob = useMotionValue(0)

  // wave channels, driven per frame
  const armUp = useMotionValue(0)
  const armSide = useMotionValue(0)
  const antenna = useMotionValue(0)
  const bodyBounce = useMotionValue(0)

  const waveStart = useRef(-1e9)
  const lastWave = useRef(-1e9)

  const headRotate = useTransform(head, (v) => `rotate(${v}deg)`)
  const eyeLeftX = useTransform(eyeX, (v) => 15.1 + v)
  const eyeRightX = useTransform(eyeX, (v) => 24.9 + v)
  const eyeCy = useTransform(eyeY, (v) => 18.1 + v)
  const eyeRy = useTransform(lid, (v) => 2.6 * Math.max(0.08, Math.min(1, v)))
  const eyeRx = useTransform(lid, (v) => 2.6 * (1 + (1 - Math.max(0.08, Math.min(1, v))) * 0.45))

  useEffect(() => {
    // first paint: everyone waves once, leader last
    const delay = index === 0 ? 2700 : 300 + (index - 1) * 800
    const id = setTimeout(() => {
      const now = performance.now()
      waveStart.current = now
      lastWave.current = now
    }, delay)
    return () => clearTimeout(id)
  }, [index])

  useAnimationFrame((t) => {
    const el = anchor.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const p = pointerRef.current
    const dist = p && p.active ? Math.hypot(p.x - cx, p.y - cy) : Infinity
    const idle = !p || !p.active || t - lastMoveRef.current > IDLE_AFTER

    // ---- gaze ----
    let tx = 0
    let ty = 0

    if (idle) {
      const a = Math.sin(t * 0.00052 + phase) * 0.95 + Math.sin(t * 0.00019 + phase * 2.3) * 0.4
      tx = Math.cos(a) * 0.9
      ty = Math.sin(a * 0.65) * 0.55
    } else {
      tx = Math.max(-1, Math.min(1, (p.x - cx) / 340))
      ty = Math.max(-1, Math.min(1, (p.y - cy) / 280))
    }

    head.set(tx * 12)
    eyeX.set(tx * 1.9)
    eyeY.set(ty * 1.15)
    bob.set(Math.sin(t * 0.0011 + phase) * 2.2)

    const near = dist < 190
    scale.set(near ? 1.08 : 1)
    lift.set(near ? -4 : 0)

    const cycle = (t + phase * 2400) % 5600
    lid.set(cycle > 5380 ? 0.1 : 1)

    // ---- wave triggers ----
    const ready = t - lastWave.current > WAVE_COOLDOWN
    if (ready && dist < REACH) {
      waveStart.current = t
      lastWave.current = t
    } else if (ready && idle && t - lastWave.current > IDLE_WAVE_GAP + phase * 900) {
      waveStart.current = t
      lastWave.current = t
    }

    // ---- wave animation ----
    const wp = (t - waveStart.current) / WAVE_MS
    if (wp >= 0 && wp <= 1) {
      const raise = wp < 0.16 ? easeInOut(wp / 0.16) : wp > 0.84 ? 1 - easeInOut((wp - 0.84) / 0.16) : 1
      const swing = wp < 0.16 || wp > 0.84 ? 0 : Math.sin(((wp - 0.16) / 0.68) * Math.PI * 5)
      armUp.set(-132 * raise)
      armSide.set(swing * 24 * raise)
      antenna.set(Math.sin(wp * Math.PI * 6 + 0.4) * 8 * raise)
      bodyBounce.set(-2.6 * Math.abs(Math.sin(wp * Math.PI * 3)) * raise)
    } else {
      armUp.set(0)
      armSide.set(0)
      antenna.set(0)
      bodyBounce.set(0)
    }
  })

  const armRotate = useTransform([armUp, armSide], ([u, s]) => u + s)

  return (
    <motion.div
      ref={anchor}
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        left,
        top,
        width: size,
        height: size,
        scale,
        y: lift,
        background:
          'radial-gradient(circle at 50% 45%, rgba(4,4,6,0.92) 0%, rgba(4,4,6,0.72) 45%, rgba(4,4,6,0) 72%)',
      }}
    >
      <motion.div style={{ y: bodyBounce }} className="h-full w-full">
        <motion.div style={{ y: bob }} className="h-full w-full">
          <motion.div style={{ y: hopValue }} className="h-full w-full">
            <motion.div style={{ rotate: headRotate }} className="h-full w-full origin-bottom">
              <svg viewBox="0 0 40 40" className="h-full w-full overflow-visible">
                <motion.g style={{ rotate: antenna, originX: 0.5, originY: 0.02 }}>
                  <line
                    x1="20"
                    y1="6.5"
                    x2="20"
                    y2="1.8"
                    stroke={accent ? '#ff4d1c' : 'rgba(242,238,231,0.5)'}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <circle cx="20" cy="1.3" r="1.6" fill={accent ? '#ff4d1c' : 'rgba(242,238,231,0.65)'} />
                </motion.g>

                <rect
                  x="4.5"
                  y="6.5"
                  width="31"
                  height="23.5"
                  rx="7"
                  fill="#0b0b0e"
                  stroke={accent ? '#ff4d1c' : 'rgba(242,238,231,0.42)'}
                  strokeWidth="1.5"
                />
                <rect
                  x="9"
                  y="11.5"
                  width="22"
                  height="12.5"
                  rx="4.5"
                  fill={accent ? 'rgba(255,77,28,0.07)' : 'rgba(242,238,231,0.06)'}
                  stroke={accent ? 'rgba(255,77,28,0.22)' : 'rgba(242,238,231,0.1)'}
                  strokeWidth="0.6"
                />
                <motion.ellipse
                  cx={eyeLeftX}
                  cy={eyeCy}
                  rx={eyeRx}
                  ry={eyeRy}
                  fill={accent ? '#ff6a3d' : '#f2eee7'}
                />
                <motion.ellipse
                  cx={eyeRightX}
                  cy={eyeCy}
                  rx={eyeRx}
                  ry={eyeRy}
                  fill={accent ? '#ff6a3d' : '#f2eee7'}
                />

                {/* resting arm, left */}
                <rect x="2.6" y="19.8" width="2.4" height="5.6" rx="1.2" fill={accent ? '#c93c17' : 'rgba(242,238,231,0.42)'} />
                <circle cx="3.8" cy="26" r="2.1" fill={accent ? '#ff6a3d' : 'rgba(242,238,231,0.6)'} />

                {/* waving arm, right: pivots at the shoulder */}
                <motion.g style={{ rotate: armRotate, originX: 0.5, originY: 0.02 }}>
                  <rect x="35" y="19.6" width="2.5" height="5.8" rx="1.25" fill={accent ? '#c93c17' : 'rgba(242,238,231,0.42)'} />
                  <circle cx="36.25" cy="26" r="2.3" fill={accent ? '#ff6a3d' : 'rgba(242,238,231,0.62)'} />
                </motion.g>

                {/* shoulder joints, drawn over the arm root so the swing reads as a joint */}
                <circle cx="3.9" cy="20.6" r="2" fill="#0b0b0e" stroke={accent ? '#ff4d1c' : 'rgba(242,238,231,0.42)'} strokeWidth="1.2" />
                <circle cx="36.1" cy="20.6" r="2" fill="#0b0b0e" stroke={accent ? '#ff4d1c' : 'rgba(242,238,231,0.42)'} strokeWidth="1.2" />

                <rect x="13" y="31" width="4.5" height="2.6" rx="1.2" fill="rgba(242,238,231,0.26)" />
                <rect x="22.5" y="31" width="4.5" height="2.6" rx="1.2" fill="rgba(242,238,231,0.26)" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function RobotSwarm({ pointerRef, lastMoveRef, containerRef }) {
  const reduced = useReducedMotion()
  const [touch, setTouch] = useState(false)
  const hop = useSpring(0, { stiffness: 280, damping: 13 })

  useEffect(() => {
    const onTouch = () => setTouch(true)
    window.addEventListener('touchstart', onTouch, { once: true, passive: true })
    return () => window.removeEventListener('touchstart', onTouch)
  }, [])

  useEffect(() => {
    const host = containerRef?.current
    if (!host) return
    const onClick = () => {
      hop.set(-18)
      setTimeout(() => hop.set(0), 240)
    }
    host.addEventListener('pointerdown', onClick)
    return () => host.removeEventListener('pointerdown', onClick)
  }, [containerRef, hop])

  const crew = useMemo(() => CREW, [])

  if (reduced || touch) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block">
      {crew.map((config, i) => (
        <Robot
          key={i}
          index={i}
          config={config}
          pointerRef={pointerRef}
          lastMoveRef={lastMoveRef}
          hopValue={hop}
        />
      ))}
    </div>
  )
}
