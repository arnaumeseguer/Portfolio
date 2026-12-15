import { useLayoutEffect, useRef } from 'react'

// Where the visitor left each page. It lasts until the site is reloaded.
const positions = new Map()

// Put the returned ref on the element that scrolls: when that page is shown again,
// it goes back to the same point. `key` is different for every page.
// `target` ({ section }) asks to go to a section instead; `onReached` tells it's been done.
// Layout effects: they move before the browser paints, so there's no visible jump.
export function useScrollMemory(key, target, onReached) {
  const ref = useRef(null)
  const shown = useRef(false)

  useLayoutEffect(() => {
    const el = ref.current
    el.scrollTop = positions.get(key) ?? 0
    const save = () => positions.set(key, el.scrollTop)
    el.addEventListener('scroll', save, { passive: true })
    return () => {
      el.removeEventListener('scroll', save)
      shown.current = false
    }
  }, [key])

  // A page that has just opened appears there directly; if it was already open, it glides.
  useLayoutEffect(() => {
    if (target) {
      scrollToSection(ref.current, target.section, !shown.current)
      if (!shown.current) positions.set(key, ref.current.scrollTop)
      onReached()
    }
    shown.current = true
  }, [target])

  return ref
}

// Takes `root` (the element that scrolls) to the element with that id, smoothly unless
// `instant` is true or the visitor asked their system for less motion.
export function scrollToSection(root, id, instant = false) {
  const el = root?.querySelector(`#${id}`)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  root.scrollTo({ top: el.offsetTop - margin, behavior: instant || reduced ? 'auto' : 'smooth' })

  // Cards light up for a moment: two of them can share a row, and then scrolling isn't enough
  // to tell which one it is (see index.css).
  if (el.tagName === 'ARTICLE') {
    el.classList.remove('lit')
    void el.offsetWidth // restarts the animation if it was still running
    el.classList.add('lit')
    el.addEventListener('animationend', () => el.classList.remove('lit'), { once: true })
  }
}
