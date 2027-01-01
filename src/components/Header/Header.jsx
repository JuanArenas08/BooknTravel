import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from '../Icons/index.jsx'
import Logo from '../Logo/Logo.jsx'
import Button from '../Button/Button.jsx'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import { whatsappLink } from '../../data/site.js'
import { publishedVisas } from '../../data/visas.js'
import { PAQUETES } from '../../data/paquetes.js'
import './Header.css'

// Menú (documento maestro §3): sin boletos aéreos.
const NAV = [
  { to: '/', label: 'Inicio', end: true },
  {
    to: '/visas',
    label: 'Visas',
    children: [
      { to: '/visas', label: 'Todas las asesorías' },
      ...publishedVisas().map((v) => ({ to: `/visas/${v.slug}`, label: v.name })),
      { to: '/visas#consulta', label: 'Consulta personalizada' },
    ],
  },
  {
    to: '/paquetes',
    label: 'Paquetes turísticos',
    children: [{ to: '/paquetes', label: 'Todos los paquetes' }, ...PAQUETES.map((p) => ({ to: `/paquetes/${p.slug}`, label: p.name }))],
  },
  { to: '/seguros', label: 'Seguros de viaje' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()
  const headerRef = useRef(null)

  const closeMenu = () => {
    setOpen(false)
    setSub(null)
  }

  useEffect(() => {
    setOpen(false)
    setSub(null)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    if (open) document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), setSub(null))
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (open) document.body.style.overflow = previousOverflow
    }
  }, [open])

  // El panel móvil empieza donde termina el encabezado, que baja 40 px
  // cuando la barra superior azul está a la vista.
  useLayoutEffect(() => {
    if (!open) return
    const header = headerRef.current
    const place = () => header.style.setProperty('--nav-top', `${header.getBoundingClientRect().bottom}px`)
    place()
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place)
      window.removeEventListener('resize', place)
    }
  }, [open])

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap site-header__row">
        <Logo height={28} />

        <nav className="nav" aria-label="Principal" data-open={open}>
          <ul className="nav__list">
            {NAV.map((item) => (
              <li key={item.to} className={`nav__item ${item.children ? 'has-sub' : ''}`} data-sub-open={sub === item.to}>
                <NavLink to={item.to} end={item.end} className="nav__link" onClick={closeMenu}>
                  {item.label}
                </NavLink>
                {item.children && (
                  <>
                    <button
                      className="nav__toggle"
                      aria-expanded={sub === item.to}
                      aria-controls={`sub${item.to.replace('/', '-')}`}
                      onClick={() => setSub(sub === item.to ? null : item.to)}
                    >
                      <span className="nav__chevron">
                        <ChevronDown size={18} aria-hidden="true" />
                      </span>
                      <span className="sr-only">Ver opciones de {item.label}</span>
                    </button>
                    <ul className="nav__sub" id={`sub${item.to.replace('/', '-')}`}>
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <NavLink to={c.to} end className="nav__sublink" onClick={closeMenu}>
                            {c.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
          <Button href={whatsappLink()} variant="primary" size="sm" icon={<WhatsAppIcon />} className="nav__cta-mobile">
            Escríbenos por WhatsApp
          </Button>
        </nav>

        <div className="site-header__actions">
          <Button href={whatsappLink()} variant="primary" size="sm" icon={<WhatsAppIcon />} className="header-cta" aria-label="Escríbenos por WhatsApp">
            WhatsApp
          </Button>
          <button className="menu-btn" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}
