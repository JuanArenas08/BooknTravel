import { useEffect, useRef, useState } from 'react'

/**
 * true cuando el elemento entra en pantalla (una sola vez).
 * Si el navegador no tiene IntersectionObserver o no envía su primer aviso
 * (algunas vistas previas), se activa tras `fallbackMs` para que nada quede vacío.
 */
export default function useInView({ threshold = 0.2, fallbackMs = 2500 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const t = setTimeout(() => setInView(true), fallbackMs)
    const io = new IntersectionObserver(
      ([e]) => {
        // El observador funciona: ya no hace falta el respaldo, que estrenaría la animación sin que nadie la vea.
        clearTimeout(t)
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [threshold, fallbackMs])
  return [ref, inView]
}
