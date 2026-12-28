import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Button } from './ui/button'
import { CursorSwarm } from './CursorSwarm'
import { ParticleText } from './ParticleText'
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
              className="relative font-display text-[clamp(3.4rem,12.6vw,10.6rem)] uppercase leading-[1.04] tracking-[-0.01em] transition-opacity duration-700 sm:leading-[0.86]"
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
