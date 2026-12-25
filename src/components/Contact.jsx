import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content'
import { Reveal } from './Reveal'

export function Contact() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [14, -14]), { stiffness: 60, damping: 20 })
  const y = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 60, damping: 20 })

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="relative mt-28 overflow-hidden border-t border-white/15 bg-[radial-gradient(120%_90%_at_50%_120%,rgba(255,77,28,0.14),transparent_62%)] sm:mt-40"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal className="flex items-center justify-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          {profile.availability}
        </Reveal>

        <motion.h2
          style={reduced ? undefined : { x, y }}
          className="mx-auto mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,7vw,6rem)] uppercase leading-[0.92]"
        >
          Let&rsquo;s build something that ships
        </motion.h2>

        <Reveal delay={0.1} className="mt-10">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block border-b border-ember pb-1 text-[clamp(1rem,2.1vw,1.6rem)] font-medium transition-colors hover:text-ember"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.16} className="mt-10 flex flex-wrap items-center justify-center gap-7 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
          {[
            { href: profile.github, label: 'GitHub' },
            { href: profile.linkedin, label: 'LinkedIn' },
            { href: profile.resume, label: 'Resume' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-1 transition-colors hover:text-bone"
            >
              {link.label}
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </Reveal>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/30 sm:px-8">
        <span>{profile.name}</span>
        <span className="hidden sm:inline">React, Tailwind and a canvas</span>
        <span>{new Date().getFullYear()}</span>
      </div>
    </section>
  )
}
