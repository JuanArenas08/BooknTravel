import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, setConsent } from '../../lib/consent.js'
import { CONFIG } from '../../data/site.js'
import './CookieBanner.css'

/**
 * Aviso de cookies. Las dos opciones tienen el mismo peso visual (sin patrones
 * oscuros) y la analítica queda apagada hasta que se acepta.
 */
export default function CookieBanner() {
  const analyticsAvailable = /^G-[A-Z0-9]+$/.test(CONFIG.analyticsId)
  const [open, setOpen] = useState(() => analyticsAvailable && !getConsent())
  const first = useRef(null)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener('bt-open-consent', reopen)
    return () => window.removeEventListener('bt-open-consent', reopen)
  }, [])

  useEffect(() => {
    if (open && getConsent()) first.current?.focus({ preventScroll: true })
  }, [open])

  if (!open) return null
  const choose = (analytics) => {
    setConsent(analytics)
    setOpen(false)
  }
  return (
    <section className="cookie" role="region" aria-labelledby="cookie-title">
      <div className="cookie__text">
        <h2 id="cookie-title">Cookies en Book&Travel</h2>
        <p>
          {analyticsAvailable
            ? 'Usamos almacenamiento necesario para la web y, con tu permiso, Google Analytics para medir visitas. El mapa y las fotos pueden conectar con proveedores externos.'
            : 'La analítica está desactivada. Usamos almacenamiento necesario para la web. El mapa y las fotos pueden conectar con proveedores externos.'}{' '}
          <Link to="/cookies">Política de cookies</Link>
        </p>
      </div>
      <div className="cookie__actions">
        <button ref={first} type="button" className="cookie__btn" onClick={() => choose(false)}>
          Solo necesarias
        </button>
        {analyticsAvailable && <button type="button" className="cookie__btn" onClick={() => choose(true)}>Aceptar analítica</button>}
      </div>
    </section>
  )
}
