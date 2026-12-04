import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts & icons (no third-party CDNs → simpler, stricter CSP)
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/roboto-slab/600.css'
import '@fontsource/roboto-slab/700.css'
import '@fontsource/roboto-slab/800.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './index.css'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
