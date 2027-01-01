import { useRef } from 'react'
import { useInView } from 'motion/react'
import Flag from '../Art/Flags.jsx'
import {
  AirplaneTilt, Bell, CalendarCheck, ChatsCircle, CreditCard, FileCheck2, FileText, FolderOpen, ListChecks, MapTrifold, SealCheck, UserFocus,
} from '../Icons/index.jsx'
import './VisaChecklist.css'

// Gana la primera coincidencia, así que el orden importa.
const SERVICE_ICONS = [
  [/perfil|elegibilidad/i, UserFocus],
  [/requisitos/i, ListChecks],
  [/formulario/i, FileText],
  [/pago|tasa/i, CreditCard],
  [/cita/i, CalendarCheck],
  [/reservas/i, AirplaneTilt],
  [/itinerario/i, MapTrifold],
  [/carpeta/i, FolderOpen],
  [/document/i, FileCheck2],
  [/entrevista/i, ChatsCircle],
  [/seguimiento/i, Bell],
]
const iconFor = text => SERVICE_ICONS.find(([pattern]) => pattern.test(text))?.[1] ?? SealCheck

/** Carpeta del trámite: cada servicio incluido recibe su visto al entrar en pantalla. */
export default function VisaChecklist({ visa }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.25 })
  return (
    <div ref={ref} className={`visa-folder${seen ? ' is-checked' : ''}`}>
      <div className="visa-folder__tab">
        <h3>Tu asesoría incluye</h3>
        <Flag code={visa.flag} width={52} />
      </div>
      <ul>
        {visa.includes.map((text, i) => {
          const Icon = iconFor(text)
          return (
            <li key={text} style={{ '--row': i }}>
              <span className="visa-folder__icon"><Icon size={26} /></span>
              <p>{text}</p>
              <svg className="visa-folder__check" viewBox="0 0 28 28" aria-hidden="true">
                <circle cx="14" cy="14" r="14" />
                <path d="M8 14.5l4 4 8-9" />
              </svg>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
