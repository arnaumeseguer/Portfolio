import React, { useCallback, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import { LanguageProvider } from './i18n.jsx'
import { ViewProvider } from './view.jsx'
import './index.css'

const LOADED_KEY = 'portfolio-loaded'

// The loading screen plays once per visit, so reloading or coming back is instant.
function alreadyLoaded() {
  try {
    return sessionStorage.getItem(LOADED_KEY) === '1'
  } catch {
    return false
  }
}

// The app mounts right away underneath; the loading screen sits on top
// and fades out to reveal it, then unmounts.
function Root() {
  const [loading, setLoading] = useState(() => !alreadyLoaded())
  const done = useCallback(() => {
    setLoading(false)
    try {
      sessionStorage.setItem(LOADED_KEY, '1')
    } catch {
      /* storage unavailable: it just plays again next time */
    }
  }, [])
  return (
    <LanguageProvider>
      <ViewProvider>
        <App />
        {loading && <LoadingScreen onDone={done} />}
      </ViewProvider>
    </LanguageProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
