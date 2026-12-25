import { ArrowUpRight } from 'lucide-react'
import { Badge } from './ui/badge'
import { Reveal } from './Reveal'
import { SectionHead } from './SectionHead'
import { projects } from '../data/content'

function Row({ project, first }) {
  return (
    <Reveal as="li" className="group/row border-b border-white/10">
      <a
        href={project.href}
        target="_blank"
        rel="noopener"
        className="grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-5 py-9 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[3.5rem_1fr] sm:gap-x-8 sm:py-12"
      >
        <span className="pt-1 font-mono text-[11px] tracking-[0.1em] text-white/30 transition-colors group-hover/row:text-ember">
          {project.index}
        </span>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3
              className={`font-display uppercase leading-none tracking-[-0.005em] transition-colors duration-300 group-hover/row:text-ember ${
                first ? 'text-[clamp(2.1rem,4.6vw,3.9rem)]' : 'text-[clamp(1.7rem,3vw,2.5rem)]'
              }`}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/30">
                {project.date}
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/30 transition-all duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-ember" />
            </div>
          </div>

          <p className="mt-2 text-[14px] text-white/75">{project.kicker}</p>

          <p className="mt-4 max-w-[74ch] text-[14.5px] leading-[1.7] text-mute">{project.body}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </ul>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/25">
              {project.stat}
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  )
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1240px] px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHead number="01" title="Selected work" note="Five systems. Code on GitHub, all of it." />
      <ol className="mt-2">
        {projects.map((project, i) => (
          <Row key={project.index} project={project} first={i === 0} />
        ))}
      </ol>
    </section>
  )
}
