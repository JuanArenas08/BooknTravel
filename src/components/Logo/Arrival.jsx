import { useEffect, useState } from 'react'
import wordmark from '../../assets/logo-on-blue.png?inline'
import './Arrival.css'

const key = 'booktravel:arrival'

function firstVisit() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(key)
  } catch {
    return performance.getEntriesByType('navigation')[0]?.type === 'navigate'
  }
}

// Se monta junto al router, fuera de las transiciones entre páginas.
export default function Arrival() {
  const [visible, setVisible] = useState(firstVisit)

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(key, '1')
    } catch {
      // La navegación interna tampoco vuelve a montar este componente.
    }
    const dismiss = () => setVisible(false)
    const timeout = window.setTimeout(dismiss, 600)
    const events = ['keydown', 'wheel', 'pagehide']
    events.forEach(name => window.addEventListener(name, dismiss))
    return () => {
      clearTimeout(timeout)
      events.forEach(name => window.removeEventListener(name, dismiss))
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className="arrival" aria-hidden="true" onClick={() => setVisible(false)}>
      <div className="arrival__dawn" />
      <img className="arrival__mark" src={wordmark} alt="" fetchPriority="high" />
      <svg className="arrival__sky" viewBox="0 0 1000 180" fill="none">
        <path d="M0 157 Q500 -80 1000 157" stroke="currentColor" opacity=".2" />
        <path className="arrival__trail" d="M0 157 Q500 -80 1000 157" pathLength="1" stroke="currentColor" strokeWidth="2" />
        <g className="arrival__flight">
          <path fill="currentColor" d="M26 0Q25 -3 17 -3L7 -3L-8 -21H-12L-5 -3L-18 -2L-23 -8H-26L-23 0L-26 8H-23L-18 2L-5 3L-12 21H-8L7 3L17 3Q25 3 26 0Z" />
        </g>
      </svg>
    </div>
  )
}
