import { useEffect, useRef } from 'react'

const CELL = 44 // size of each square, in pixels
const SPEED = 7.5 // pixels per second
const LINE = '#26272f'

// The drifting grid behind the Home tab and the loading screen.
// It's drawn on a canvas instead of animated with CSS because it moves very slowly:
// some browsers (Firefox, Zen) round CSS movement to whole pixels, and then the lines
// jump. On a canvas, a line between two pixels is blended over both, so it glides.
export default function GridBackground({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: false })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let width = 0
    let height = 0

    function draw(now) {
      // The position depends only on the clock, so the loading screen's grid and
      // the Home one behind it always match while one fades into the other.
      const offset = reducedMotion.matches ? 0 : ((now / 1000) * SPEED) % CELL
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)
      ctx.fillStyle = LINE
      for (let x = offset; x < width; x += CELL) ctx.fillRect(x, 0, 1, height)
      for (let y = offset; y < height; y += CELL) ctx.fillRect(0, y, width, 1)
    }

    function loop(now) {
      draw(now)
      raf = requestAnimationFrame(loop)
    }

    // One still frame for visitors who asked their system for less motion.
    function start() {
      cancelAnimationFrame(raf)
      if (reducedMotion.matches) draw(0)
      else raf = requestAnimationFrame(loop)
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now()) // resizing clears the canvas: repaint now to avoid a flash
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    reducedMotion.addEventListener('change', start)
    start()

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <div className={`bg-grid ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
