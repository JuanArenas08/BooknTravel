import { Suspense, useEffect, useRef, useState } from 'react'

/**
 * Monta su contenido solo cuando está cerca de la pantalla (rootMargin).
 * Mientras tanto reserva el alto indicado para que la página no salte.
 * fill: ocupa el alto y ancho del padre (para piezas que miden su contenedor).
 */
export default function Defer({ children, minHeight = 400, margin = '400px', fallback = null, fill = false }) {
  const ref = useRef(null)
  const [show, setShow] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (show) return
    const el = ref.current
    const near = () => {
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight + 600 && r.bottom > -600
    }
    const reveal = () => setShow(true)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && reveal(), { rootMargin: margin })
    io.observe(el)
    // Respaldo: en algunos visores (iframes, vistas previas) el observador no avisa.
    // Se comprueba la posición al desplazar y, como último recurso, se monta a los 3 s.
    const onScroll = () => near() && reveal()
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    const t = setTimeout(reveal, 3000)
    if (near()) reveal()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll, { capture: true })
      clearTimeout(t)
    }
  }, [show, margin])
  return (
    <div ref={ref} style={{ ...(show ? null : { minHeight }), ...(fill ? { height: '100%', width: '100%' } : null) }}>
      {show ? <Suspense fallback={fallback || <div style={{ minHeight }} />}>{children}</Suspense> : fallback}
    </div>
  )
}
