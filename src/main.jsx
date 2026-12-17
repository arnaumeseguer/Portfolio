import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import FadeIn from './components/FadeIn.jsx'
import { LanguageProvider } from './i18n.jsx'
import { ViewProvider } from './view.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <ViewProvider>
        <App />
        <FadeIn />
      </ViewProvider>
    </LanguageProvider>
  </React.StrictMode>,
)
