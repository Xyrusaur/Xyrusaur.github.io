import { projects } from '../../data/site'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/motion'

export function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const rest = projects.filter((project) => project !== featured)
  const years = projects.map((project) => Number(project.year)).filter(Number.isFinite)
  const range = years.length ? `${Math.min(...years)} — ${Math.max(...years)}` : ''

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <Reveal>
        <p className="text-[10px] uppercase tracking-[0.24em] text-accent">~/projects</p>
        <h1 className="mt-4 text-[clamp(46px,8vw,88px)] leading-[0.95] font-bold tracking-[-0.06em]">
          Projects<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-muted sm:text-[14px]">
          Hardware, firmware and web builds from my desk in Paraparaumu. Different tools each time, same habit of
          taking something apart until it works.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-faint">
          <span>{projects.length} projects</span>
          <span>hardware / software</span>
          <span>{range}</span>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-col gap-5">
        <ProjectCard project={featured} featured />
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index + 1} />
          ))}
        </div>
      </div>

      <Reveal className="mt-8">
        <p className="border border-line p-5 text-[11px] leading-relaxed text-muted">
          <span className="mr-2 text-accent">//</span>
          More builds are on the bench. This page grows as they do.
        </p>
      </Reveal>
    </div>
  )
}
