import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/source-serif-4/400.css'
import '@fontsource/source-serif-4/500.css'
import './design/index.css'
import { applyAccent, usePrefs } from '@/store/prefs'
import App from './App'

applyAccent(usePrefs.getState().accent)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
