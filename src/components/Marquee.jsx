import { marquee } from '../data/content'

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="relative border-y border-white/10 bg-ink/60 py-3.5 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent" />
      <div className="flex w-max animate-[marquee_52s_linear_infinite] items-center gap-6 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-6">
            {item}
            <span className="text-ember">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
