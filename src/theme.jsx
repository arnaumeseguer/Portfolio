import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Light or dark. The colors of each one are in index.css, and tailwind.config.js names them.
// A small script in index.html puts the saved theme before the page is drawn, so there's no flash.
const STORAGE_KEY = 'portfolio-theme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#ffffff' : '#000000'
  }, [theme])

  const value = useMemo(() => {
    function toggleTheme() {
      const next = theme === 'light' ? 'dark' : 'light'
      setTheme(next)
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
