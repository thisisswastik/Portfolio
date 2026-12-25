import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Button } from './ui/button'
import { navLinks, profile } from '../data/content'

function Clock() {
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString('en-GB', {
        timeZone: profile.timezone,
        hour: '2-digit',
        minute: '2-digit',
      })
      setNow(t)
    }
    tick()
    const id = setInterval(tick, 20000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mute lg:inline">
      {now} IST
    </span>
  )
}

export function Nav() {
  const [stuck, setStuck] = useState(false)
  const { scrollYProgress } = useScroll()
  const width = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-ember"
        style={{ scaleX: width }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          stuck ? 'border-b border-white/10 bg-ink/80 py-3 backdrop-blur-xl' : 'border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em]">{profile.name}</span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] text-mute md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="group relative py-1 transition-colors hover:text-bone">
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Clock />
            <Button href={profile.resume} target="_blank" rel="noopener" size="sm" className="border border-white/20">
              Resume
            </Button>
          </div>
        </div>
      </header>
    </>
  )
}
