import { useEffect, useRef } from 'react'

// PLACEHOLDER — replace the contents of this component to build the
// real 2D world. The canvas + resize handling is already wired up.
export default function GamePane() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf

    function resize() {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    window.addEventListener('resize', resize)
    resize()

    const stars = Array.from({ length: 50 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      s: Math.random() * 0.3 + 0.05,
    }))
    const box = { x: 40, y: 40, vx: 1.5, vy: 1.1, size: 16 }

    function frame() {
      ctx.fillStyle = '#1b1c22'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = 'rgba(255,255,255,0.22)'
      stars.forEach((st) => {
        const x = st.x * canvas.width
        const y = (st.y * canvas.height + performance.now() * st.s * 0.02) % canvas.height
        ctx.beginPath()
        ctx.arc(x, y, st.r, 0, Math.PI * 2)
        ctx.fill()
      })

      box.x += box.vx
      box.y += box.vy
      if (box.x < 0 || box.x > canvas.width - box.size) box.vx *= -1
      if (box.y < 0 || box.y > canvas.height - box.size) box.vy *= -1
      ctx.fillStyle = '#d8a657'
      ctx.fillRect(box.x, box.y, box.size, box.size)

      raf = requestAnimationFrame(frame)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="relative h-full">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute left-3.5 bottom-3.5 bg-black/70 border border-border px-2.5 py-1.5 rounded text-[11.5px] text-dim">
        <b className="text-gold font-semibold">2D world</b> — placeholder. Replace this
        component to build the real thing.
      </div>
    </div>
  )
}
