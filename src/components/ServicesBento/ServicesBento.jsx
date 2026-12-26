import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { IMAGES } from '../../data/images.js'
import { CONSULTA, publishedVisas } from '../../data/visas.js'
import { SEGURO } from '../../data/content.js'
import './ServicesBento.css'

function VisaOffer() {
  return (
    <article className="offer offer--visa">
      <h3>Asesoría para tu visa.</h3>
      <p>Revisamos tu perfil y preparamos contigo los requisitos de tu solicitud.</p>
      <ul className="offer-destinations">
        {publishedVisas().map(v => <li key={v.slug}><Link to={'/visas/' + v.slug}><span>{v.name}</span><strong>${v.general}</strong></Link></li>)}
      </ul>
      <p className="offer__fine">Honorarios por solicitante. Tasas externas aparte.</p>
      <div className="offer__actions"><Button to="/visas">Elegir mi asesoría</Button><Link to="/visas#consulta">Consulta personalizada · ${CONSULTA.general}</Link></div>
    </article>
  )
}

function StudentOffer() {
  const schengen = publishedVisas().find(v => v.slug === 'schengen')
  return (
    <article className="offer offer--student">
      <p className="offer-saving">50<span>%</span></p>
      <h3>Tu asesoría de visa,<br />a mitad de precio.</h3>
      <p>Para estudiantes activos con certificado de matrícula vigente.</p>
      <dl className="offer-student-example"><dt>{schengen.name}</dt><dd><del>${schengen.general}</del><strong>${schengen.student}</strong></dd></dl>
      <p className="offer__fine">Aplica al estudiante. Tasas externas y acompañantes se pagan aparte.</p>
      <Button to="/visas#estudiantes" variant="secondary">Ver mi tarifa de estudiante</Button>
    </article>
  )
}

function InsuranceOffer() {
  const [days, setDays] = useState(7)
  const total = (Math.round(days * SEGURO.dailyRate * 100) / 100).toFixed(2)
  return (
    <article className="offer offer--insurance">
      <h3>Seguro de viaje Schengen.</h3>
      <p className="offer-daily-price"><strong>${SEGURO.dailyRate.toFixed(2)}</strong><span>por día y persona</span></p>
      <p>Desde EUR 30.000 de cobertura médica y certificado para tu solicitud de visa.</p>
      <div className="offer-duration" role="group" aria-label="Duración del seguro">
        {[7,15,30].map(d => <button type="button" key={d} aria-pressed={days === d} onClick={() => setDays(d)}>{d} días</button>)}
      </div>
      <div className="offer-estimate" aria-live="polite"><span>Estimado para una persona</span><strong>${total}</strong></div>
      <p className="offer__fine">El asesor confirma el precio final según el plan.</p>
      <Button to={'/seguros?dias=' + days} variant="secondary">Cotizar mi seguro</Button>
    </article>
  )
}

function AirportTransferOffer() {
  const [city, setCity] = useState('Guayaquil')
  return (
    <article className="offer offer--transfer">
      <SmartImage src={IMAGES.peopleAeropuerto.src} alt={IMAGES.peopleAeropuerto.alt} className="offer-transfer-photo" loading="lazy" />
      <div className="offer-transfer-body">
        <h3>Tu viaje empieza<br />en la puerta de casa.</h3>
        <p>Traslado al aeropuerto de Guayaquil y de regreso, sin costo adicional con tu paquete.</p>
        <div className="offer-cities" role="group" aria-label="Ciudad de recogida">
          {['Guayaquil','Durán','Samborondón'].map(value => <button type="button" key={value} aria-pressed={city === value} onClick={() => setCity(value)}>{value}</button>)}
        </div>
        <div className="offer-transfer-route" aria-live="polite">
          <div><strong>{city}</strong><span>Tu domicilio</span></div><span className="offer-transfer-route__line" aria-hidden="true" /><div><strong>GYE</strong><span>Aeropuerto</span></div>
        </div>
        <p className="offer__fine">Aplica a paquetes con salida y regreso por Guayaquil.</p>
        <Link to="/paquetes" className="offer-transfer-link">Ver paquetes con traslado</Link>
      </div>
    </article>
  )
}

export default function ServicesBento() {
  return <div className="sb"><VisaOffer /><StudentOffer /><InsuranceOffer /><AirportTransferOffer /></div>
}
