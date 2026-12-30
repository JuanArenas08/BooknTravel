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
  const [open, setOpen] = useState(() => Boolean(CONFIG.analyticsId) && !getConsent())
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
          Usamos solo lo necesario para que la web funcione. Con tu permiso, también medimos las visitas para mejorarla. Nada de publicidad.{' '}
          <Link to="/cookies">Política de cookies</Link>
        </p>
      </div>
      <div className="cookie__actions">
        <button ref={first} type="button" className="cookie__btn" onClick={() => choose(false)}>
          Solo necesarias
        </button>
        <button type="button" className="cookie__btn" onClick={() => choose(true)}>
          Aceptar analítica
        </button>
      </div>
    </section>
  )
}
