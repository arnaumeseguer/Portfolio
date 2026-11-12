import React, { useCallback, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import './index.css'

// The app mounts right away underneath; the loading screen sits on top
// and fades out to reveal it, then unmounts.
function Root() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])
  return (
    <>
      <App />
      {loading && <LoadingScreen onDone={done} />}
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
