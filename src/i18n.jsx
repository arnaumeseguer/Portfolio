import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './data/ui'

export const LANGS = ['en', 'ca', 'es']
const STORAGE_KEY = 'portfolio-lang'

// 1. the one in the address (/en, /ca, /es), 2. the one the visitor chose before, 3. the first
// one of their browser's languages that we have, 4. English.
function detectLanguage() {
  const inAddress = window.location.pathname.split('/')[1]
  if (LANGS.includes(inAddress)) return inAddress
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    /* storage unavailable: detect from the browser instead */
  }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const code = tag?.toLowerCase().split('-')[0]
    if (LANGS.includes(code)) return code
  }
  return 'en'
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui[lang].pageTitle
  }, [lang])

  const value = useMemo(() => {
    // Only a choice made by the visitor is saved and goes to the address, never the detected
    // language: so the plain address opens in the language of whoever receives it.
    function setLang(next) {
      setLangState(next)
      window.history.replaceState(null, '', `/${next}`)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* storage unavailable: the choice lasts until the page reloads */
      }
    }
    return { lang, setLang, t: ui[lang] }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
