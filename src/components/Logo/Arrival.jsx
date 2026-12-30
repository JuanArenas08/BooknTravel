import { useEffect, useState } from 'react'
import wordmark from '../../assets/logo-on-blue.png'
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
    const timeout = window.setTimeout(dismiss, 2350)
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
      <div className="arrival__curtain">
        <div className="arrival__mark">
          {/* Los trazos solo revelan los píxeles del logo original. */}
          <svg className="arrival__letters" viewBox="0 0 982 149">
            <mask id="arrival-ink">
              <g fill="none" stroke="white" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength="1" d="M9 137V42H32C63 42 65 85 31 86H10H31C76 86 71 137 33 137H9" />
                <path pathLength="1" d="M138 40a50 49 0 1 0 0.1 0" />
                <path pathLength="1" d="M265 40a50 49 0 1 0 0.1 0" />
                <path pathLength="1" d="M347 42V137M401 40L347 88L405 139" />
                <path pathLength="1" d="M517 139L454 72C431 41 502 34 481 70C470 86 422 104 442 131Q464 152 517 106" />
                <path pathLength="1" d="M663 137V72V92Q674 65 693 73" />
                <path pathLength="1" d="M742 70a35 34 0 1 0 .1 0M773 72V138" />
                <path pathLength="1" d="M798 70L828 138L858 70" />
                <path pathLength="1" d="M882 101H945C935 48 867 70 882 119Q903 160 947 121" />
                <path pathLength="1" d="M972 42V138" />
              </g>
            </mask>
            <image href={wordmark} width="982" height="149" mask="url(#arrival-ink)" />
          </svg>
          <img className="arrival__plane" src={wordmark} alt="" />
        </div>
      </div>
    </div>
  )
}
