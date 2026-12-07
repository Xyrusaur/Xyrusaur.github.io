import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { site } from '../../data/site'
import { MatrixRain } from '../components/MatrixRain'
import { TerminalWindow } from '../components/Terminal'

export function Home() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <MatrixRain className="absolute inset-0 size-full" />
      <div className="hero-vignette absolute inset-0" aria-hidden />
      <div className="scanlines absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 sm:px-8">
        <motion.div
          className="w-full max-w-2xl"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TerminalWindow title={site.prompt}>
            <p className="text-[12px] tracking-[0.08em] text-muted">
              <span className="text-accent">&gt;</span> whoami
            </p>
            <h1 className="text-glow mt-3 text-[clamp(38px,8vw,70px)] leading-[1.02] font-bold tracking-[-0.055em] text-fg">
              Xyrus Babao
            </h1>
            <p className="mt-4 text-[12px] leading-relaxed text-muted sm:text-[13px]">{site.role}</p>
            <p className="mt-5 flex items-center gap-2 text-[13px] text-accent" aria-hidden>
              <span>&gt;</span>
              <span className="caret" />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
              <Link
                to="/projects"
                className="inline-flex h-11 items-center gap-2 border border-accent bg-accent px-4 text-[10px] uppercase tracking-[0.16em] text-black transition-colors hover:border-fg hover:bg-fg"
              >
                view projects
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 border border-line px-4 text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                about me
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-faint">
              <span>
                <span className="mr-1.5 text-accent">●</span>
                {site.location}
              </span>
              <span className="hidden sm:inline">{site.school}</span>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>

      <div className="relative z-10 overflow-hidden border-t border-line bg-black/60 py-3" aria-hidden>
        <div className="flex w-max animate-marquee whitespace-nowrap text-[9.5px] uppercase tracking-[0.24em] text-muted">
          {[...site.marquee, ...site.marquee].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
              <span className="px-6">{item}</span>
              <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
