import { useEffect, useState } from 'react'
import GridBackground from './GridBackground'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n'
import { useView } from '../view'

// Purely cosmetic: the "load" is a random duration, not real progress.
const MIN_MS = 2300
const MAX_MS = 3500
const HOLD_MS = 180 // pause at 100% before fading
const FADE_MS = 550

const STEPS = [
  [0, 'mounting filesystem'],
  [30, 'reading ~/projects'],
  [60, 'spawning invaders'],
  [90, 'almost there'],
  [100, 'ready'],
]

// Random, uneven progress curve: a few keyframes with bursts and stalls,
// always increasing and always ending at exactly 100% at t = 1.
function makeCurve() {
  const times = [0, ...Array.from({ length: 3 }, Math.random).sort(), 1]
  const values = [0, ...Array.from({ length: 3 }, () => Math.random() * 100).sort((a, b) => a - b), 100]
  return (t) => {
    let i = 1
    while (i < times.length - 1 && t > times[i]) i++
    const span = times[i] - times[i - 1] || 1
    const k = Math.min(1, Math.max(0, (t - times[i - 1]) / span))
    const eased = k * k * (3 - 2 * k) // smoothstep inside each segment
    return values[i - 1] + (values[i] - values[i - 1]) * eased
  }
}

export default function LoadingScreen({ onDone }) {
  const { t } = useLanguage()
  const { simple } = useView()
  const [progress, setProgress] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const duration = MIN_MS + Math.random() * (MAX_MS - MIN_MS)
    const curve = makeCurve()
    const start = performance.now()
    let raf
    let holdTimer
    let fadeTimer

    function tick(now) {
      const t = Math.min(1, (now - start) / duration)
      setProgress(curve(t))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        holdTimer = setTimeout(() => {
          setFading(true)
          fadeTimer = setTimeout(onDone, FADE_MS)
        }, HOLD_MS)
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(holdTimer)
      clearTimeout(fadeTimer)
    }
  }, [onDone])

  // Any key skips it too.
  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  const pct = Math.floor(progress)
  const status = [...STEPS].reverse().find(([at]) => pct >= at)[1]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-app text-ink transition-opacity ease-out motion-reduce:transition-none"
      style={{ opacity: fading ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
      onClick={onDone}
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <GridBackground />
      <div className="relative w-[min(420px,calc(100vw-32px))] text-[12.5px]">
        <div className="mb-4 text-[13px]">
          {simple ? (
            <span className="text-[22px] font-bold">{profile.name}</span>
          ) : (
            <>
              <span className="text-sage">guest@portfolio</span>
              <span className="text-dim">:~$ </span>
              <span>./boot.sh</span>
            </>
          )}
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-gold" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-2.5 flex justify-between text-dim">
          <span>
            {!simple && status}
            {!simple && pct < 100 && <span className="animate-pulse">_</span>}
          </span>
          <span className="tabular-nums text-ink">{String(pct).padStart(3, ' ')}%</span>
        </div>

        <p className="mt-8 text-center text-dim">{t.skipLoading}</p>
      </div>
    </div>
  )
}
