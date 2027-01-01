import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import TopBar from './components/TopBar/TopBar.jsx'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat/WhatsAppFloat.jsx'
import CookieBanner from './components/CookieBanner/CookieBanner.jsx'
import { trackPage } from './lib/consent.js'
import ClickSpark from './components/reactbits/ClickSpark/ClickSpark.jsx'
import { COARSE_POINTER, LOW_POWER } from './lib/perf.js'
import PageSkeleton from './components/ui/PageSkeleton.jsx'
import useScrollRestore from './hooks/useScrollRestore.js'
import { endIntro } from './lib/intro.js'
import Home from './pages/Home.jsx'

// Cada página se descarga por separado; mientras llega se muestra un Skeleton (MUI).
const Visas = lazy(() => import('./pages/Visas.jsx'))
const VisaDetail = lazy(() => import('./pages/VisaDetail.jsx'))
const Paquetes = lazy(() => import('./pages/Paquetes.jsx'))
const PaqueteDetail = lazy(() => import('./pages/PaqueteDetail.jsx'))
const Seguros = lazy(() => import('./pages/Seguros.jsx'))
const Nosotros = lazy(() => import('./pages/Nosotros.jsx'))
const Permisos = lazy(() => import('./pages/Permisos.jsx'))
const Contacto = lazy(() => import('./pages/Contacto.jsx'))
const Privacidad = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Privacidad })))
const Terminos = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Terminos })))
const Reembolsos = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Reembolsos })))
const Cookies = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Cookies })))
const Licencias = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Licencias })))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// Chispas al hacer clic solo en equipos con mouse y potencia suficiente.
const SPARKS = !LOW_POWER && !COARSE_POINTER
function Sparks({ children }) {
  if (!SPARKS) return children
  return (
    <ClickSpark sparkColor="#f6b63c" sparkSize={9} sparkRadius={22} sparkCount={8} duration={420}>
      {children}
    </ClickSpark>
  )
}

// Rutas del documento maestro §3. /visas/canada responde 404 mientras esté sin publicar.
export default function App() {
  useScrollRestore()
  useEffect(() => { endIntro() }, [])
  const location = useLocation()
  useEffect(() => trackPage(window.location.pathname), [location.pathname])
  const reduce = useReducedMotion()
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Saltar al contenido
      </a>
      <TopBar />
      <Header />
      <Sparks>
      <main id="main" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} data-route={location.pathname} {...fade}>
            <Suspense fallback={<PageSkeleton />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/visas" element={<Visas />} />
                <Route path="/visas/:slug" element={<VisaDetail />} />
                <Route path="/paquetes" element={<Paquetes />} />
                <Route path="/paquetes/:slug" element={<PaqueteDetail />} />
                <Route path="/seguros" element={<Seguros />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/registros-permisos" element={<Permisos />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/privacidad" element={<Privacidad />} />
                <Route path="/terminos" element={<Terminos />} />
                <Route path="/reembolsos" element={<Reembolsos />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/licencias" element={<Licencias />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      </Sparks>
      <Footer />
      <WhatsAppFloat />
      <CookieBanner />
    </>
  )
}
