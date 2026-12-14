import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import TopBar from './components/TopBar/TopBar.jsx'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat/WhatsAppFloat.jsx'
import ClickSpark from './components/reactbits/ClickSpark/ClickSpark.jsx'
import PageSkeleton from './components/ui/PageSkeleton.jsx'
import useScrollRestore from './hooks/useScrollRestore.js'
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
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

// Rutas del documento maestro §3. /visas/canada responde 404 mientras esté sin publicar.
export default function App() {
  useScrollRestore()
  const location = useLocation()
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
      <ClickSpark sparkColor="#ecba53" sparkSize={9} sparkRadius={22} sparkCount={8} duration={420}>
      <main id="main" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} {...fade}>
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
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      </ClickSpark>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
