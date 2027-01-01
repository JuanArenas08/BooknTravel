import { useEffect, useState } from 'react'
import LineSidebar from '../reactbits/LineSidebar/LineSidebar.jsx'
import './SectionNav.css'

/**
 * Índice lateral de la página (LineSidebar de React Bits). Aparece en pantallas
 * anchas al pasar el encabezado y marca la sección visible.
 */
export default function SectionNav({ sections }) {
  const [active, setActive] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(sections.findIndex((s) => s.id === e.target.id))
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [sections])

  return (
    <nav className={`section-nav ${show ? 'is-on' : ''}`} aria-label="En esta página" inert={!show ? true : undefined}>
      <LineSidebar
        items={sections.map((s) => s.label)}
        active={active}
        accentColor="#2e4869"
        textColor="#566679"
        markerColor="#c3cfdc"
        showIndex={false}
        markerLength={22}
        maxShift={10}
        itemGap={14}
        fontSize={0.92}
        onItemClick={(i) => document.getElementById(sections[i].id)?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        })}
      />
    </nav>
  )
}
