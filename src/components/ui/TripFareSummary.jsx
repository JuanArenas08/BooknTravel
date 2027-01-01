import { useId } from 'react'
import Paper from '@mui/material/Paper'
import CountryFlag from './CountryFlag.jsx'
import Button from '../Button/Button.jsx'
import { FLIGHT_TIMES } from '../../data/flightTimes.js'
import AnimatedScene from '../Art/AnimatedScene.jsx'
import './TripFareSummary.css'

function Airport({ code, name, flag }) {
  return (
    <div className="fare-airport">
      <CountryFlag code={flag} />
      <strong>{code}</strong>
      <span>{name}</span>
    </div>
  )
}

function FlightArc() {
  return (
    <AnimatedScene className="fare-arc" viewBox="0 0 200 68" fill="none">
      <path d="M16 54 Q100 -22 184 54" stroke="#80a0b5" strokeWidth="1.75" strokeDasharray="4 5" />
      <circle cx="16" cy="54" r="4" fill="#003c6a" />
      <circle cx="184" cy="54" r="4" fill="#003c6a" />
      <g className="fare-arc__plane">
        <path fill="#003c6a" stroke="var(--blue-50)" strokeWidth="2" strokeLinejoin="round"
          d="M20 0Q19 -3 12 -3H5L-5 -16H-10L-5 -3L-13 -2L-16 -7H-20L-18 0L-20 7H-16L-13 2L-5 3L-10 16H-5L5 3H12Q19 3 20 0Z" />
      </g>
    </AnimatedScene>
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
        </div>
        <div className="fare-route" aria-label={`Desde ${origin === 'GYE' ? 'Guayaquil' : 'Quito'} hasta ${trip.airport}`}>
          <Airport code={origin} name={origin === 'GYE' ? 'Guayaquil' : 'Quito'} flag="ec" />
          <FlightArc key={origin + trip.code} />
          <Airport code={trip.code} name={trip.airport} flag={trip.flag} />
        </div>
        <div className="fare-flight-time" aria-live="polite">
          <p>{!time ? 'Duración del vuelo' : time.connection ? 'Duración con escala' : 'Vuelo directo de referencia'}<strong>{time?.label || 'Por confirmar'}</strong></p>
          <p>{time?.connection ? 'El asesor confirma el tiempo total y las conexiones.' : 'Tiempo aproximado. La ruta y las escalas se confirman al cotizar.'}</p>
          {time && <a href={time.source} target="_blank" rel="noreferrer">Referencia de duración</a>}
        </div>
      </div>
      <div className="fare-summary__price">
        <p>Desde <strong>${trip.price}</strong><span>USD por persona</span></p>
        <p className="fare-summary__conditions">Tarifa final según fechas, ocupación y disponibilidad.</p>
        <p className="fare-summary__extras">{trip.excludesNote ?? 'Consulta con tu asesor qué gastos se pagan por separado.'}</p>
        <Button href="#cotizar" variant="primary">Cotizar este viaje</Button>
      </div>
    </Paper>
  )
}
