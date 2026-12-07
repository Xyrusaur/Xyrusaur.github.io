import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function TerminalWindow({
  title,
  children,
  className,
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cx('terminal-window min-w-0', className)}>
      <div className="terminal-bar">
        <span className="terminal-dot terminal-dot--on" />
        <span className="terminal-dot" />
        <span className="terminal-dot" />
        <span className="ml-2 truncate text-[10px] tracking-[0.08em] text-muted">{title}</span>
        <span className="ml-auto hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-faint sm:flex">
          <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" aria-hidden />
          online
        </span>
      </div>
      <div className="p-5 sm:p-8">{children}</div>
    </div>
  )
}
