import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import './styles/global.css'
import './lib/perf.js'
import App from './App.jsx'

// En producción se usa BrowserRouter (URLs limpias: /visas/americana).
// La vista previa de un solo archivo (npm run build:preview) usa MemoryRouter,
// porque el visor de artifacts no permite rutas en la URL.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router basename={import.meta.env.VITE_PREVIEW ? undefined : import.meta.env.BASE_URL}>
      <App />
    </Router>
  </StrictMode>,
)
