import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'

const GLYPHS =
  'アァカサタナハマヤラワイキシチニヒミリウクスツヌフムユルエケセテネヘメレオコソトノホモヨロ0123456789ABCDEF<>[]{}/|=+-*#$%&@'
const FONT = "'Roboto Mono Variable', ui-monospace, monospace"

/**
 * A canvas of falling glyphs. The trail comes from painting a translucent
 * black rectangle over the last frame, so no character history is stored.
 * Reduced-motion visitors get the same field as a single still image.
 */
export function MatrixRain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let still = reducedMotion.matches
    let disposed = false
    let width = 0
    let height = 0
    let fontSize = 16
    let columns = 0
    let drops: number[] = []
    let speeds: number[] = []
    let frame = 0
    let last = 0

    const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

    const drawStill = () => {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)
      ctx.font = `${fontSize}px ${FONT}`
      for (let column = 0; column < columns; column += 1) {
        for (let row = 0; row < height / fontSize; row += 1) {
          if (Math.random() < 0.18) {
            ctx.fillStyle = `rgba(57, 255, 20, ${0.05 + Math.random() * 0.2})`
            ctx.fillText(glyph(), column * fontSize, row * fontSize)
          }
        }
      }
    }

    // A full trail per column means the first frame already reads as rain,
    // instead of waiting several seconds for drops seeded above the viewport.
    const drawTrail = (column: number, head: number) => {
      const x = column * fontSize
      for (let row = 0; row < head; row += 1) {
        if (Math.random() < 0.55) {
          ctx.fillStyle = `rgba(57, 255, 20, ${0.05 + Math.random() * 0.2})`
          ctx.fillText(glyph(), x, row * fontSize)
        }
      }
      ctx.shadowColor = 'rgba(57, 255, 20, 0.85)'
      ctx.shadowBlur = 7
      ctx.fillStyle = '#eaffea'
      ctx.fillText(glyph(), x, head * fontSize)
      ctx.shadowBlur = 0
    }

    const draw = (now: number) => {
      if (disposed || still) return
      frame = window.requestAnimationFrame(draw)
      if (now - last < 40) return
      last = now

      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'
      ctx.fillRect(0, 0, width, height)
      ctx.font = `${fontSize}px ${FONT}`

      for (let column = 0; column < columns; column += 1) {
        const x = column * fontSize
        const y = drops[column] * fontSize
        if (y > -fontSize && y < height + fontSize) {
          ctx.shadowColor = 'rgba(57, 255, 20, 0.85)'
          ctx.shadowBlur = 7
          ctx.fillStyle = Math.random() < 0.07 ? '#eaffea' : '#5bff45'
          ctx.fillText(glyph(), x, y)
          ctx.shadowBlur = 0
        }
        if (y > height && Math.random() > 0.975) drops[column] = Math.random() * -20
        drops[column] += speeds[column]
      }
    }

    const start = () => {
      if (disposed || still) return
      window.cancelAnimationFrame(frame)
      last = 0
      frame = window.requestAnimationFrame(draw)
    }

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      fontSize = width < 640 ? 13 : 16
      columns = Math.ceil(width / fontSize)
      drops = Array.from({ length: columns }, () => 1 + Math.random() * (height / fontSize - 1))
      speeds = Array.from({ length: columns }, () => 0.45 + Math.random() * 0.85)
      if (still) {
        drawStill()
      } else {
        ctx.fillStyle = '#000000'
        ctx.fillRect(0, 0, width, height)
        ctx.font = `${fontSize}px ${FONT}`
        for (let column = 0; column < columns; column += 1) {
          drawTrail(column, Math.floor(drops[column]))
        }
      }
    }

    const restart = () => {
      window.cancelAnimationFrame(frame)
      setup()
      start()
    }

    const observer = new ResizeObserver(restart)
    observer.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) window.cancelAnimationFrame(frame)
      else start()
    }
    const onPreference = () => {
      still = reducedMotion.matches
      restart()
    }

    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener('change', onPreference)

    setup()
    start()

    if (document.fonts) {
      void document.fonts.ready.then(() => {
        if (!disposed) restart()
      })
    }

    return () => {
      disposed = true
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener('change', onPreference)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={cx('pointer-events-none', className)} />
}
