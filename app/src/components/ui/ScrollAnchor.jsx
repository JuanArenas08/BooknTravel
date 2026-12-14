// Enlace a una sección de la misma página. Desplaza con JS para que funcione
// igual con BrowserRouter y con HashRouter (vista previa), y mueve el foco.
export default function ScrollAnchor({ href, children, onClick, ...rest }) {
  const go = (e) => {
    const el = document.getElementById(href.slice(1))
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
    onClick?.(e)
  }
  return (
    <a href={href} onClick={go} {...rest}>
      {children}
    </a>
  )
}
