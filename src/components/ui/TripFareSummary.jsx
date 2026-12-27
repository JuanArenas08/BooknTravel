import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Button from '../Button/Button.jsx'
import { FLIGHT_TIMES } from '../../data/flightTimes.js'
import './TripFareSummary.css'

export default function TripFareSummary({ trip, origin = 'GYE', onOriginChange }) {
  const id = useId()
  const reduce = useReducedMotion()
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
        <p className="fare-summary__name">{trip.name}</p>
        <div className="fare-route" aria-label={`Desde ${origin === 'GYE' ? 'Guayaquil' : 'Quito'} hasta ${trip.airport}`}>
          <div><strong>{origin}</strong><span>{origin === 'GYE' ? 'Guayaquil' : 'Quito'}</span></div>
          <span className="fare-route__line" aria-hidden="true">
            <motion.span key={origin + trip.code} className="fare-route__plane"
              initial={{ left: reduce ? '50%' : '5%' }}
              animate={{ left: reduce ? '50%' : '95%' }}
              transition={{ duration: reduce ? 0 : 3.2, ease: 'easeInOut' }}>
              <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor"><path d="m29 16-11-4V4l-2-2-2 2v8L3 16v2l11-2v9l-4 3v2l6-2 6 2v-2l-4-3v-9l11 2z" /></svg>
            </motion.span>
          </span>
          <div><strong>{trip.code}</strong><span>{trip.airport}</span></div>
        </div>
        <div className="fare-flight-time" aria-live="polite">
          <p>{time?.connection ? 'Duración con escala' : 'Vuelo directo de referencia'}<strong>{time?.label || 'Por confirmar'}</strong></p>
          <p>{time?.connection ? 'El asesor confirma el tiempo total y las conexiones.' : 'Tiempo aproximado. La ruta y las escalas se confirman al cotizar.'}</p>
          {time && <a href={time.source} target="_blank" rel="noreferrer">Referencia de duración</a>}
        </div>
      </div>
      <div className="fare-summary__price">
        <p>Desde <strong>${trip.price}</strong><span>USD por persona</span></p>
        <Button href="#cotizar" variant="primary">Cotizar este viaje</Button>
        <p className="fare-summary__conditions">Tarifa final según fechas, ocupación y disponibilidad.</p>
      </div>
    </Paper>
  )
}
