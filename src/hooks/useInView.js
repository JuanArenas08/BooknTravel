import { useEffect, useRef, useState } from 'react'

/**
 * true cuando el elemento entra en pantalla (una sola vez).
 * Si el navegador no tiene IntersectionObserver o el aviso no llega (iframes,
 * vistas previas), se activa solo tras `fallbackMs` para que nada quede vacío.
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
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold }
    )
    io.observe(el)
    const t = setTimeout(() => setInView(true), fallbackMs)
    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [threshold, fallbackMs])
  return [ref, inView]
}
