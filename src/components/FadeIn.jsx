import { useEffect, useState } from 'react'

const FADE_MS = 1400
const MAX_WAIT_MS = 1000 // longest wait for the fonts, for slow connections

// The site fades in: a sheet of the background color, over everything, that goes away.
// (From black in the dark theme, from white in the light one.)
// Clicks pass through it, so nobody has to wait for it to finish.
export default function FadeIn() {
  const [phase, setPhase] = useState('covered') // covered | fading | gone

  // It waits for the fonts of the first screen, so the text doesn't change shape halfway.
  useEffect(() => {
    let current = true
    const fonts = Promise.all(['400', '700'].map((weight) => document.fonts.load(`${weight} 16px "Instrument Sans"`)))
    const limit = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS))
    Promise.race([fonts, limit])
      .catch(() => {}) // without the fonts, the system's are used
      .then(() => current && setPhase('fading'))
    return () => {
      current = false
    }
  }, [])

  if (phase === 'gone') return null
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 bg-app transition-opacity ease-in-out"
      style={{ opacity: phase === 'covered' ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
      aria-hidden="true"
      onTransitionEnd={() => setPhase('gone')}
    />
  )
}
