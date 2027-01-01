import { useState } from 'react'
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number'
import { motion, useReducedMotion } from 'motion/react'
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard.jsx'
import GlareHover from '../reactbits/GlareHover/GlareHover.jsx'
import StudentPassport from '../Art/StudentPassport.jsx'
import TransferRoute from '../Art/TransferRoute.jsx'
import Flag from '../Art/Flags.jsx'
import { Link } from 'react-router-dom'
import Button from '../Button/Button.jsx'
import { CONSULTA, publishedVisas } from '../../data/visas.js'
import { whatsappLink } from '../../data/site.js'
import { SEGURO } from '../../data/content.js'
import './ServicesBento.css'

function VisaOffer() {
  return (
    <article className="offer offer--visa">
      <h3>Asesoría para tu visa.</h3>
      <p>Revisamos tu perfil y preparamos contigo los requisitos de tu solicitud.</p>
      <ul className="offer-destinations">
        {publishedVisas().map(v => <li key={v.slug}><Link to={'/visas/' + v.slug}><span className="offer-destination__flag"><Flag code={v.flag} width={130} /></span><span className="offer-destination__name">{v.name}</span><strong>${v.general}</strong></Link></li>)}
      </ul>
      <p className="offer__fine">Honorarios por solicitante. Tasas externas aparte.</p>
      <div className="offer__actions"><Button to="/visas">Elegir mi asesoría</Button><Link className="offer-consultation" to="/visas#consulta"><span>Consulta personalizada</span><strong>${CONSULTA.general}</strong></Link></div>
    </article>
  )
}

function StudentOffer() {
  const schengen = publishedVisas().find(v => v.slug === 'schengen')
  return (
    <article className="offer offer--student">
      <div className="offer-student-head">
        <p className="offer-saving">50<span>%</span></p>
        <StudentPassport />
      </div>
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
  const total = Math.round(days * SEGURO.dailyRate * 100) / 100
  return (
    <article className="offer offer--insurance">
      <p className="insurance-kicker">Para tu visa Schengen</p>
      <h3>Viaja con tranquilidad.</h3>
      <p className="insurance-description">Seguro de viaje con certificado para tu solicitud y cobertura médica desde EUR 30.000.</p>
      <div className="insurance-rate"><span>Desde</span><strong>${SEGURO.dailyRate.toFixed(2)}</strong><span>por día y persona</span></div>
      <p className="insurance-question">¿Cuántos días viajas?</p>
      <div className="offer-duration" role="group" aria-label="Duración del seguro">
        {[7,15,30].map(d => <button type="button" key={d} aria-pressed={days === d} onClick={() => setDays(d)}>{d} días</button>)}
      </div>
      <div className="offer-estimate" aria-live="polite"><span>Estimado para {days} días<br />por persona</span><strong aria-hidden="true">$<SlidingNumber number={total} decimalPlaces={2} /></strong><span className="sr-only">${total.toFixed(2)}</span></div>
      <p className="offer__fine">El asesor confirma el precio final según el plan.</p>
      <Button to={'/seguros?dias=' + days}>Cotizar mi seguro</Button>
      <Link className="insurance-visas-link" to="/visas">Ver todas las asesorías de visas <span aria-hidden="true">→</span></Link>
    </article>
  )
}

function AirportTransferOffer() {
  const [city, setCity] = useState('Guayaquil')
  return (
    <article className="offer offer--transfer" id="traslado">
      <div className="offer-transfer-body">
        <h3>Tu viaje empieza<br />en la puerta de casa.</h3>
        <p>Traslado al aeropuerto de Guayaquil y de regreso, sin costo adicional con tu paquete.</p>
        <div className="offer-cities" role="group" aria-label="Ciudad de recogida">
          {['Guayaquil','Durán','Samborondón'].map(value => <button type="button" key={value} aria-pressed={city === value} onClick={() => setCity(value)}>{value}</button>)}
        </div>
        <div className="offer-transfer-selection" aria-live="polite">
          <h4>Recogida en {city}</h4>
          <TransferRoute city={city} />
        </div>
        <p className="offer__fine">Incluido en paquetes con salida y regreso por Guayaquil. El asesor confirma la dirección y los horarios.</p>
        <Button href={whatsappLink(`¡Hola, Book&Travel! Me interesa un paquete con traslado de ida y vuelta desde mi domicilio en ${city} al aeropuerto de Guayaquil. Quiero consultar disponibilidad, recogida y horarios.`)}>Consultar traslado desde {city}</Button>
        <Link to="/paquetes" className="offer-transfer-link">Ver paquetes con traslado</Link>
      </div>
    </article>
  )
}

export default function ServicesBento() {
  const reduce = useReducedMotion()
  const cards = [
    ['visa', <VisaOffer key="visa" />],
    ['student', <StudentOffer key="student" />],
    ['insurance', <InsuranceOffer key="insurance" />],
    ['transfer', <AirportTransferOffer key="transfer" />],
  ]
  return (
    <div className="sb">
      {cards.map(([kind, card], index) => (
        <motion.div key={kind} className={'offer-cell offer-cell--' + kind}
          initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: .45, delay: index * .06 }}>
          {kind === 'student' ? (
            <GlareHover mode="loop" interval={5} glareColor="#ffffff" glareOpacity={.35}
              borderRadius="24px" background="transparent">{card}</GlareHover>
          ) : (
            <SpotlightCard theme={kind === 'visa' ? 'dark' : 'light'} intensity={.15}
              spotlightColor={kind === 'insurance' ? '#5b7fa8' : '#ecba53'}
              style={{ '--spotlight-card-surface': kind === 'visa' ? 'var(--blue-900)' : '#ffffff' }}>
              {card}
            </SpotlightCard>
          )}
        </motion.div>
      ))}
    </div>
  )
}
