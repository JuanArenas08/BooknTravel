import { useId } from 'react'
import { useReducedMotion } from 'motion/react'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Button from '../Button/Button.jsx'
import { FLIGHT_TIMES } from '../../data/flightTimes.js'
import './TripFareSummary.css'

const ecuador = ['ec', 'Ecuador']
const destinations = {
  GPS: ecuador,
  PTY: ['pa', 'Panamá'],
  PUJ: ['do', 'República Dominicana'],
}

function Airport({ code, name, country }) {
  const [flag, label] = country
  return (
    <div className="fare-airport">
      <img width="36" height="27" src={import.meta.env.BASE_URL + 'flags/' + flag + '.svg'} alt={label} />
      <strong>{code}</strong>
      <span>{name}</span>
    </div>
  )
}

function FlightArc() {
  const reduce = useReducedMotion()
  const route = 'M16 54 Q100 -22 184 54'
  return (
    <svg className="fare-arc" aria-hidden="true" viewBox="0 0 200 68" fill="none">
      <path d={route} stroke="#8297ab" strokeWidth="1.75" strokeDasharray="4 5" />
      <circle cx="16" cy="54" r="4" fill="#183d62" />
      <circle cx="184" cy="54" r="4" fill="#183d62" />
      <g transform={reduce ? 'translate(100 16)' : undefined}>
        {!reduce && <animateMotion path={route} dur="5s" rotate="auto" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;1" keyPoints="0;1" keySplines=".35 0 .65 1" />}
        {!reduce && <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.12;.84;.96;1" dur="5s" repeatCount="indefinite" />}
        <path fill="#102f51" stroke="var(--blue-50)" strokeWidth="2" strokeLinejoin="round"
          d="M20 0Q19 -3 12 -3H5L-5 -16H-10L-5 -3L-13 -2L-16 -7H-20L-18 0L-20 7H-16L-13 2L-5 3L-10 16H-5L5 3H12Q19 3 20 0Z" />
      </g>
    </svg>
  )
}

export default function TripFareSummary({ trip, origin = 'GYE', onOriginChange }) {
  const id = useId()
  const time = FLIGHT_TIMES[trip.code]?.[origin]
  return (
    <Paper component="section" elevation={0} className="fare-summary" aria-label="Vuelo y tarifa del paquete">
      <div className="fare-summary__trip">
        <div className="fare-summary__topline">
          <label htmlFor={id}>Salida desde
            <select id={id} value={origin} onChange={event => onOriginChange?.(event.target.value)}>
              <option value="GYE">Guayaquil</option><option value="UIO">Quito</option>
            </select>
          </label>
          <Chip label={trip.duration} size="small" />
        </div>
        <div className="fare-route" aria-label={`Desde ${origin === 'GYE' ? 'Guayaquil' : 'Quito'} hasta ${trip.airport}`}>
          <Airport code={origin} name={origin === 'GYE' ? 'Guayaquil' : 'Quito'} country={ecuador} />
          <FlightArc key={origin + trip.code} />
          <Airport code={trip.code} name={trip.airport} country={destinations[trip.code]} />
        </div>
        <div className="fare-flight-time" aria-live="polite">
          <p>{time?.connection ? 'Duración con escala' : 'Vuelo directo de referencia'}<strong>{time?.label || 'Por confirmar'}</strong></p>
          <p>{time?.connection ? 'El asesor confirma el tiempo total y las conexiones.' : 'Tiempo aproximado. La ruta y las escalas se confirman al cotizar.'}</p>
          {time && <a href={time.source} target="_blank" rel="noreferrer">Referencia de duración</a>}
        </div>
      </div>
      <div className="fare-summary__price">
        <p>Desde <strong>${trip.price}</strong><span>USD por persona</span></p>
        <p className="fare-summary__conditions">Tarifa final según fechas, ocupación y disponibilidad.</p>
        <p className="fare-summary__extras">{trip.excludesNote ?? (
          trip.code === 'PTY'
            ? 'Las entradas al Canal y a la Zona Libre, los almuerzos y las cenas se pagan aparte.'
            : 'Las excursiones opcionales y el seguro se pagan aparte.'
        )}</p>
        <Button href="#cotizar" variant="primary">Cotizar este viaje</Button>
      </div>
    </Paper>
  )
}
