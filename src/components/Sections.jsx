import { Reveal } from './Reveal'
import { SectionHead } from './SectionHead'
import { experience, research, toolkit, education, beyond } from '../data/content'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead number="02" title="Experience" note="One long internship, real traffic." />
      <div className="grid grid-cols-12 gap-y-8 pt-10">
        <div className="col-span-12 md:col-span-4">
          <Reveal>
            <h3 className="text-[clamp(1.2rem,1.7vw,1.45rem)] font-semibold tracking-[-0.01em]">{experience.role}</h3>
            <p className="mt-1.5 text-[14.5px] text-ember">
              {experience.org} <span className="text-white/30">/</span> {experience.mode}
            </p>
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/35">
              {experience.dates}
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-8 md:pl-6">
          <ul className="space-y-5">
            {experience.points.map((point, i) => (
              <Reveal as="li" key={i} delay={i * 0.06} className="relative pl-5 text-[14.5px] leading-[1.7] text-white/65">
                <span className="absolute left-0 top-[0.6em] h-px w-2.5 bg-ember" />
                {point}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead number="03" title="Research" note="First author on both." />
      <div className="grid grid-cols-12">
        {research.map((paper, i) => (
          <Reveal
            key={paper.venue}
            delay={i * 0.08}
            className={`col-span-12 border-b border-white/10 py-9 md:col-span-6 md:py-11 ${
              i === 0 ? 'md:border-r md:border-white/10 md:pr-10' : 'md:pl-10'
            }`}
          >
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ember">{paper.venue}</p>
            <h3 className="mt-3 max-w-[34ch] text-[clamp(1rem,1.4vw,1.2rem)] font-medium leading-[1.42] text-bone">
              {paper.title}
            </h3>
            <p className="mt-4 text-[12.5px] text-white/35">{paper.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Toolkit() {
  return (
    <section id="toolkit" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead number="04" title="Toolkit" note="What I reach for, roughly in order." />
      <div className="grid grid-cols-2 gap-x-6 gap-y-9 pt-10 sm:grid-cols-3 lg:grid-cols-5">
        {toolkit.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.05}>
            <h3 className="border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
              {group.group}
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-[13.5px] leading-snug text-white/70">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead number="05" title="Education" />
      <div className="grid grid-cols-12 gap-y-10 pt-10">
        <div className="col-span-12 md:col-span-7">
          <Reveal>
            <h3 className="max-w-[26ch] text-[clamp(1.15rem,1.9vw,1.5rem)] font-semibold leading-snug tracking-[-0.012em]">
              {education.school}
            </h3>
            <p className="mt-2 text-[14.5px] text-ember">{education.degree}</p>
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/35">{education.dates}</p>
            <p className="mt-5 max-w-[58ch] text-[13.5px] leading-relaxed text-mute">{education.coursework}</p>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-5 md:pl-6">
          <Reveal delay={0.08}>
            <h3 className="border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
              Beyond code
            </h3>
            <ul className="mt-5 space-y-4">
              {beyond.map((item) => (
                <li key={item.head} className="text-[13.5px] leading-relaxed text-white/65">
                  <strong className="font-semibold text-bone">{item.head}</strong>
                  <span className="text-white/40">, </span>
                  {item.body}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
