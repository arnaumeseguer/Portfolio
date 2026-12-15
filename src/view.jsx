import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Two ways of showing the same content:
//   code    looks like a code editor: file names with extensions, raw text, monospace font
//   simple  for people who don't program: plain names, designed pages, terminal folded
const STORAGE_KEY = 'portfolio-view'

function savedView() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'simple'
  } catch {
    return false
  }
}

const ViewContext = createContext(null)

export function ViewProvider({ children }) {
  const [simple, setSimpleState] = useState(savedView)

  // index.css reads this attribute to change the font
  useEffect(() => {
    document.documentElement.dataset.view = simple ? 'simple' : 'code'
  }, [simple])

  const value = useMemo(() => {
    function setSimple(next) {
      setSimpleState(next)
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'simple' : 'code')
      } catch {
        /* storage unavailable: the choice lasts until the page reloads */
      }
    }
    return { simple, setSimple }
  }, [simple])

  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>
}

export function useView() {
  return useContext(ViewContext)
}
