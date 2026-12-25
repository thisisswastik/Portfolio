import { Reveal } from './Reveal'

export function SectionHead({ number, title, note }) {
  return (
    <Reveal className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/20 pb-6">
      <h2 className="flex items-baseline gap-4 font-display text-[clamp(1.8rem,3.4vw,2.9rem)] uppercase leading-none">
        <span className="font-mono text-[11px] tracking-[0.14em] text-ember">{number}</span>
        {title}
      </h2>
      {note ? <p className="text-[13px] text-mute">{note}</p> : null}
    </Reveal>
  )
}
