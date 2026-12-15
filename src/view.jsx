import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Two ways of showing the same content:
//   code    looks like a code editor: file names with extensions, raw text, monospace font
//   simple  for people who don't program: plain names, designed pages, terminal folded
// Every visit starts in the simple one. The choice isn't saved on purpose.
const ViewContext = createContext(null)

export function ViewProvider({ children }) {
  const [simple, setSimple] = useState(true)

  // index.css reads this attribute to change the font
  useEffect(() => {
    document.documentElement.dataset.view = simple ? 'simple' : 'code'
  }, [simple])

  const value = useMemo(() => ({ simple, setSimple }), [simple])

  return <ViewContext.Provider value={value}>{children}</ViewContext.Provider>
}

export function useView() {
  return useContext(ViewContext)
}
