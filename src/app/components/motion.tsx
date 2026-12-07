import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/** Fades and lifts content into view once, without animating for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reducedMotion = useReducedMotion()
  const target = { opacity: 1, y: 0 }

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? target : { opacity: 0, y }}
      whileInView={target}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: reducedMotion ? 0 : 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
