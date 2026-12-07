import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: site.timezone,
        }).format(new Date()),
      )
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (to: string, label: string) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cx(
          'link-draw inline-flex h-14 items-center text-[10px] uppercase tracking-[0.18em] transition-colors',
          isActive ? 'text-accent' : 'text-muted hover:text-fg',
        )
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b border-line bg-black/75 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex h-14 items-center gap-2.5" aria-label={`${site.name} — home`}>
          <span className="grid size-7 place-items-center border border-line-strong text-[11px] font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-black">
            &gt;_
          </span>
          <span className="hidden text-[11px] tracking-[-0.02em] text-muted transition-colors group-hover:text-fg sm:inline">
            {site.handle}@portfolio<span className="text-accent">:~$</span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-7">
          {link('/projects', 'projects')}
          {link('/about', 'about')}
          <span className="hidden border-l border-line pl-4 text-[10px] uppercase tracking-[0.16em] tabular-nums text-faint md:inline">
            NZ {time}
          </span>
        </nav>
      </div>
    </header>
  )
}
