import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'
import './TripFareSummary.css'

export default function TripFareSummary({ trip }) {
  return (
    <Paper component="section" elevation={0} className="fare-summary" aria-label="Resumen del paquete">
      <div className="fare-summary__trip">
        <div className="fare-summary__topline">
          <p>Tu paquete de un vistazo</p>
          <Chip label={trip.duration} size="small" />
        </div>
        <h3>{trip.name}</h3>
        <div className="fare-route" aria-label={`Salidas desde Guayaquil o Quito. Llegada a ${trip.airport}.`}>
          <div><strong>GYE / UIO</strong><span>Guayaquil o Quito</span></div>
          <span className="fare-route__line" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor"><path d="m29 16-11-4V4l-2-2-2 2v8L3 16v2l11-2v9l-4 3v2l6-2 6 2v-2l-4-3v-9l11 2z" /></svg>
          </span>
          <div><strong>{trip.code}</strong><span>{trip.airport}</span></div>
        </div>
      </div>
      <div className="fare-summary__price">
        <p>Desde <strong>${trip.price}</strong> <span>USD / persona</span></p>
        <Tooltip describeChild arrow enterTouchDelay={0}
          title="Precio referencial sujeto a fechas, ocupación y disponibilidad. Un asesor confirma la tarifa final antes de reservar.">
          <button type="button" className="fare-summary__terms">Sobre la tarifa</button>
        </Tooltip>
        <a href="#cotizar" className="fare-summary__cta">Cotizar este viaje
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
        </a>
      </div>
    </Paper>
  )
}
