import { Link } from 'react-router'

import { site } from '../../data/site'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-black">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-accent">// end of file</p>
            <p className="mt-3 text-[20px] font-bold tracking-[-0.04em]">{site.name}</p>
            <p className="mt-1 text-[11px] text-muted">
              {site.age} · {site.school} · {site.location}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.18em] text-muted">
            <Link to="/" className="link-draw inline-flex h-11 items-center transition-colors hover:text-accent">
              home
            </Link>
            <Link to="/projects" className="link-draw inline-flex h-11 items-center transition-colors hover:text-accent">
              projects
            </Link>
            <Link to="/about" className="link-draw inline-flex h-11 items-center transition-colors hover:text-accent">
              about
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[10px] uppercase tracking-[0.16em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>built with react, typescript + roboto mono</p>
        </div>
      </div>
    </footer>
  )
}
