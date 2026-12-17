import { createContext, useContext, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'

// Light or dark. The colors of each one are in index.css, and tailwind.config.js names them.
// A small script in index.html puts the saved theme before the page is drawn, so there's no flash.
const STORAGE_KEY = 'portfolio-theme'

const ThemeContext = createContext(null)

// Changes the page inside `update`, fading from how it looked before to how it looks after.
// The browser does it with two pictures of the whole page (the fade is in index.css). Without
// that function, or if the visitor asked their system for less motion, it changes at once.
function withFade(update) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) update()
  else document.startViewTransition(update)
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)

  const value = useMemo(() => {
    function toggleTheme() {
      const next = theme === 'light' ? 'dark' : 'light'
      withFade(() => {
        document.documentElement.dataset.theme = next
        document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#ffffff' : '#000000'
        flushSync(() => setTheme(next)) // right now: the browser takes the second picture after this
      })
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* storage unavailable: the choice lasts until the page reloads */
      }
    }
    return { theme, toggleTheme }
  }, [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
