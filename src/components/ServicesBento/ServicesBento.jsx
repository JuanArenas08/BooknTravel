import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard.jsx'
import GlareHover from '../reactbits/GlareHover/GlareHover.jsx'
import InsuredLuggage from '../Art/InsuredLuggage.jsx'
import StudentPassport from '../Art/StudentPassport.jsx'
import TransferRoute from '../Art/TransferRoute.jsx'
import Flag from '../Art/Flags.jsx'
import { Link } from 'react-router-dom'
import Counter from '../reactbits/Counter/Counter.jsx'
import Highlight from '../ui/Highlight.jsx'
import Button from '../Button/Button.jsx'
import { CONSULTA, publishedVisas } from '../../data/visas.js'
import { whatsappLink } from '../../data/site.js'
import { SEGURO } from '../../data/content.js'
import { estimateTotal } from '../../lib/insurance.js'
import './ServicesBento.css'

// Borde ondulado del sello del descuento (14 ondas)
const SEAL_PATH = 'M95.0 50.0A10.2 10.2 0 0190.5 69.5A10.2 10.2 0 0178.1 85.2A10.2 10.2 0 0160.0 93.9A10.2 10.2 0 0140.0 93.9A10.2 10.2 0 0121.9 85.2A10.2 10.2 0 019.5 69.5A10.2 10.2 0 015.0 50.0A10.2 10.2 0 019.5 30.5A10.2 10.2 0 0121.9 14.8A10.2 10.2 0 0140.0 6.1A10.2 10.2 0 0160.0 6.1A10.2 10.2 0 0178.1 14.8A10.2 10.2 0 0190.5 30.5A10.2 10.2 0 0195.0 50.0z'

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

/** Grupo de opciones en píldora: una sola queda elegida. */
function ChoicePills({ label, labelledBy, className, options, value, onChange }) {
  return (
    <div className={className} role="group" aria-label={label} aria-labelledby={labelledBy}>
      {options.map(option => (
        <button type="button" key={option.value} aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  )
}

function PercentSeal() {
  return (
    <svg viewBox="0 0 100 100" className="offer-seal">
      <path d={SEAL_PATH} fill="var(--yellow)" />
      <circle cx="50" cy="50" r="38" fill="var(--blue-900)" />
      <g fill="none" stroke="var(--yellow)" strokeWidth="7" strokeLinecap="round">
        <path d="M65 33L35 67" />
        <circle cx="37" cy="38" r="7.5" />
        <circle cx="63" cy="62" r="7.5" />
      </g>
    </svg>
  )
}

/** Las dos tarifas a escala: la barra del estudiante mide lo que paga respecto a la general. */
function StudentRate({ visa }) {
  return (
    <div className="student-rate" aria-live="polite">
      <p className="student-rate__visa"><Flag code={visa.flag} width={36} /><strong>{visa.name}</strong></p>
      <p className="student-rate__bar"><span>Tarifa general</span><del>${visa.general}</del></p>
      <p className="student-rate__row">
        <span className="student-rate__bar student-rate__bar--student" style={{ width: `${(visa.student / visa.general) * 100}%` }}>
          <Counter tabular={false} value={visa.student} prefix="$" fontSize="var(--price-size)" fontWeight={750} className="student-rate__price" />
        </span>
        <span>Estudiante</span>
      </p>
    </div>
  )
}

const MAX_DAYS = 30

/** Total del seguro sobre un calendario de 30 días: se llenan los días que dura el viaje. */
function InsuranceEstimate({ days }) {
  return (
    <div className="insurance-estimate">
      <div className="insurance-estimate__total" aria-live="polite">
        <p><strong>{days} días de viaje</strong><span>Estimado por persona</span></p>
        <Counter tabular={false} value={estimateTotal(days, 1)} decimals={2} prefix="$" fontSize="var(--price-size)" fontWeight={750} className="insurance-estimate__price" />
      </div>
      <div className="insurance-estimate__days" aria-hidden="true">
        {Array.from({ length: MAX_DAYS }, (_, i) => (
          <span key={i} className={i < days ? 'is-trip' : undefined} style={{ '--day': i }} />
        ))}
      </div>
    </div>
  )
}

function StudentOffer() {
  const visas = publishedVisas()
  const [slug, setSlug] = useState('schengen')
  const visa = visas.find(v => v.slug === slug)
  return (
    <article className="offer offer--student">
      <div className="offer-head">
        <p className="offer-saving">
          <span className="sr-only">50%</span>
          <span className="offer-saving__figure" aria-hidden="true"><Counter tabular={false} value={50} fontSize="1em" /><PercentSeal /></span>
        </p>
        <StudentPassport />
      </div>
      <h3>Tu asesoría de visa,<br /><Highlight>a mitad de precio.</Highlight></h3>
      <p>Para estudiantes activos con certificado de matrícula vigente.</p>
      <p className="offer-question" id="student-visa-question">¿Qué trámite necesitas?</p>
      <ChoicePills className="offer-visas" labelledBy="student-visa-question" value={slug} onChange={setSlug}
        options={visas.map(v => ({ value: v.slug, label: v.name }))} />
      <StudentRate visa={visa} />
      <p className="offer__fine">Aplica al estudiante. Tasas externas y acompañantes se pagan aparte.</p>
      <Button to="/visas#estudiantes" variant="secondary">Ver mi tarifa de estudiante</Button>
    </article>
  )
}

function InsuranceOffer() {
  const [days, setDays] = useState(7)
  return (
    <article className="offer offer--insurance">
      <p className="insurance-kicker">Para tu visa Schengen</p>
      <div className="offer-head">
        <p className="insurance-rate">
          <span>Desde</span>
          <Counter tabular={false} value={SEGURO.dailyRate} decimals={2} prefix="$" fontSize="var(--rate-size)" fontWeight={750} className="insurance-rate__price" />
          <span>por día y persona</span>
        </p>
        <InsuredLuggage />
      </div>
      <h3>Viaja con <Highlight>tranquilidad.</Highlight></h3>
      <p className="insurance-description">Seguro de viaje con certificado para tu solicitud y cobertura médica desde EUR 30.000.</p>
      <p className="offer-question" id="insurance-days-question">¿Cuántos días viajas?</p>
      <ChoicePills className="offer-duration" labelledBy="insurance-days-question" value={days} onChange={setDays}
        options={[7, 15, 30].map(d => ({ value: d, label: `${d} días` }))} />
      <InsuranceEstimate days={days} />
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
        <ChoicePills className="offer-cities" label="Ciudad de recogida" value={city} onChange={setCity}
          options={['Guayaquil', 'Durán', 'Samborondón'].map(name => ({ value: name, label: name }))} />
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
            <GlareHover mode="loop" interval={5} glareColor="#ffffff" blendMode="normal" glareOpacity={.35}
              borderRadius="24px" background="transparent">{card}</GlareHover>
          ) : (
            <SpotlightCard theme={kind === 'visa' ? 'dark' : 'light'} intensity={.15}
              spotlightColor={kind === 'insurance' ? '#4d7797' : '#f6b63c'}
              style={{ '--spotlight-card-surface': kind === 'visa' ? 'var(--blue-900)' : '#ffffff' }}>
              {card}
            </SpotlightCard>
          )}
        </motion.div>
      ))}
    </div>
  )
}
