import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { Reveal } from './motion'

const active = new Set<Project['status']>(['Active build', 'In progress'])

export function ProjectCard({
  project,
  index = 0,
  featured = false,
}: {
  project: Project
  index?: number
  featured?: boolean
}) {
  return (
    <Reveal className="h-full" delay={(index % 3) * 0.08} y={20}>
      <article
        className={cx(
          'project-card flex h-full flex-col overflow-hidden',
          featured && 'lg:grid lg:grid-cols-[0.82fr_1fr]',
        )}
      >
        <div
          className={cx(
            'project-media relative',
            featured ? 'aspect-[3/4] lg:aspect-auto lg:min-h-[520px]' : 'aspect-[16/10]',
          )}
          style={{ backgroundColor: project.tint }}
        >
          <img
            src={project.cover}
            alt={project.alt}
            loading="lazy"
            className={featured ? 'object-contain' : 'object-cover'}
          />
          {featured && (
            <span className="absolute left-4 top-4 border border-line-strong bg-black/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-accent">
              featured build
            </span>
          )}
          {project.imageCredit && (
            <span className="absolute bottom-3 left-4 max-w-[calc(100%-2rem)] bg-black/80 px-2 py-1 text-[10.5px] leading-snug tracking-[0.01em] text-faint">
              {project.imageCredit}
            </span>
          )}
        </div>

        <div className={cx('flex flex-1 flex-col p-6', featured && 'sm:p-8 lg:justify-center lg:p-10')}>
          <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em]">
            <span className="text-accent">{project.category}</span>
            <span className="tabular-nums text-faint">{project.year}</span>
          </div>

          <h2
            className={cx(
              'mt-4 font-bold tracking-[-0.04em] text-fg',
              featured ? 'text-[clamp(30px,4vw,44px)] leading-[1.05]' : 'text-[24px] leading-tight',
            )}
          >
            {project.title}
          </h2>

          <p
            className={cx(
              'mt-3 leading-relaxed text-muted',
              featured ? 'text-[14px] sm:text-[15px]' : 'text-[12.5px]',
            )}
          >
            {project.summary}
          </p>

          {featured && project.details && (
            <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
              {project.details.map((detail) => (
                <li key={detail} className="flex gap-2.5 text-[12px] leading-relaxed text-muted">
                  <span className="mt-[0.45em] size-1 shrink-0 bg-accent" aria-hidden />
                  {detail}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6">
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="border border-line px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-faint"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-faint">
              <span
                className={cx(
                  'size-1.5 rounded-full',
                  active.has(project.status) ? 'bg-accent' : 'bg-muted',
                )}
                aria-hidden
              />
              {project.status}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
