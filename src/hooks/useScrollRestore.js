import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Al cambiar de ruta sube al inicio; si hay #ancla, desplaza hasta esa sección.
export default function useScrollRestore() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    let frame
    let observer
    const scrollToTarget = () => {
      let targetId
      try { targetId = decodeURIComponent(hash.slice(1)) } catch { return false }
      const el = document.getElementById(targetId)
      if (!el || el.closest('[data-route]')?.getAttribute('data-route') !== pathname) return false
      frame = requestAnimationFrame(() => {
        el.scrollIntoView({ block: 'start', behavior: 'instant' })
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
      })
      observer?.disconnect()
      return true
    }
    if (!scrollToTarget()) {
      observer = new MutationObserver(scrollToTarget)
      observer.observe(document.getElementById('main'), { childList: true, subtree: true })
    }
    return () => { observer?.disconnect(); cancelAnimationFrame(frame) }
  }, [pathname, hash, key])
}
