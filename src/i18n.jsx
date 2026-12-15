import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './data/ui'

export const LANGS = ['en', 'ca', 'es']
const STORAGE_KEY = 'portfolio-lang'

// 1. the language the visitor chose before, 2. the first one of their browser's
// languages that we have, 3. English.
function detectLanguage() {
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
    // Only a choice made by the visitor is saved, never the detected language.
    function setLang(next) {
      setLangState(next)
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
