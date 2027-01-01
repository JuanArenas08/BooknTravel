import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarCheck, FileCheck2, Ambulance, MapTrifold } from '../components/Icons/index.jsx'
import ServiceLoopIcon from '../components/Art/ServiceLoopIcon.jsx'
import Counter from '../components/reactbits/Counter/Counter.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import { IMAGES, smaller } from '../data/images.js'
import Faq from '../components/Faq/Faq.jsx'
import InsuranceCalculator from '../components/Calculator/InsuranceCalculator.jsx'
import InsuranceForm from '../components/Forms/InsuranceForm.jsx'
import Button from '../components/Button/Button.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { SEGURO } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

const ICONS = ['medico', 'medicina', 'emergencia', 'equipaje', 'repatriacion', 'asistencia']
const SCHENGEN_ICONS = [MapTrifold, CalendarCheck, Ambulance, FileCheck2]
// Explicación corta de cada cobertura (sin montos: dependen del plan y del proveedor)
const COVER_LINES = [
  'Atención si te enfermas o tienes un accidente.',
  'Medicinas recetadas durante el viaje.',
  'Ambulancia o traslado al centro médico.',
  'Apoyo si la aerolínea pierde o retrasa tu maleta.',
  'Regreso a Ecuador cuando es necesario.',
  'Una línea de ayuda a cualquier hora.',
]

export default function Seguros() {
  usePageMeta({
    title: 'Seguros de viaje y seguro Schengen desde $5.75 por día | Book&Travel',
    description: 'Seguro de viaje Schengen con cobertura mínima de EUR 30.000 y certificado para tu visa. Calcula tu estimación y cotiza gratis.',
  })
  const [estimate, setEstimate] = useState(null)
  const [params] = useSearchParams()
  const requestedDays = Number(params.get('dias'))
  const initialDays = Number.isInteger(requestedDays) && requestedDays >= 1 && requestedDays <= 365 ? requestedDays : 15

  const quote = (est) => {
    setEstimate(est)
    const el = document.getElementById('cotizacion')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el?.querySelector('input[name="name"]')?.focus({ preventScroll: true })
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Seguros de viaje' }]}
        background={IMAGES.paris}
        title="¿Cuánto cuesta tu seguro de viaje?"
        lead="Calcula tu seguro Schengen según los días de viaje y el número de viajeros. Si vas a otro destino, te ayudamos a elegir la cobertura."
        aside={<InsuranceCalculator key={initialDays} initialDays={initialDays} onQuote={quote} />}
      />

      <section className="section" aria-labelledby="cob-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="cob-title">Qué puede cubrir tu póliza</h2>
            <p>Trabajamos con diferentes proveedores. Los límites y exclusiones dependen del plan que elijas, y puedes contratar el seguro aunque no compres un paquete ni una asesoría.</p>
          </div>
          <div className="cov2">
            <figure className="cov2__photo">
              <SmartImage src={smaller(IMAGES.peoplePasaporte, 900).src} alt={IMAGES.peoplePasaporte.alt} className="cov2__img" loading="lazy" />
              <figcaption className="cov2__badge">
                <ServiceLoopIcon name="asistencia" size={24} /> Asistencia a cualquier hora, según el plan
              </figcaption>
            </figure>
            <ul className="cov2__grid">
              {SEGURO.coverages.map((c, i) => {
                return (
                  <li key={c} className="cov2__item">
                    <span className="cov2__ic">
                      <ServiceLoopIcon name={ICONS[i]} size={32} />
                    </span>
                    <span>
                      <strong>{c}</strong>
                      <span>{COVER_LINES[i]}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="sch-title">
        <div className="wrap schengen-offer">
          <div className="schengen-offer__summary">
            <h2 id="sch-title">Seguro de viaje Schengen</h2>
            <p className="schengen-offer__lead">Te ayudamos a elegir el plan para tus fechas y revisamos la póliza antes de emitirla.</p>
            <p className="schengen-offer__price">
              <span>Desde</span><strong className="tabular">${SEGURO.dailyRate.toFixed(2)}</strong><span>por día y persona</span>
            </p>
            <Button href="#cotizacion" variant="primary">Cotizar mi seguro Schengen</Button>
            <p className="schengen-offer__terms">Tarifa referencial sujeta a disponibilidad y condiciones del plan contratado.</p>
          </div>
          <div className="schengen-offer__policy">
            <SmartImage src={IMAGES.seguroSchengen.src} alt={IMAGES.seguroSchengen.alt} className="schengen-offer__photo" loading="lazy" />
            <div className="schengen-offer__cover">
              <h3>Qué debe incluir tu póliza</h3>
              <p className="schengen-offer__minimum">
                <Counter value={SEGURO.schengenMinimum} locale="es-EC" prefix="EUR " fontSize="var(--minimum-size)" fontWeight={600} tabular={false} />
                <span>de cobertura médica mínima</span>
              </p>
              <ul>
                {SEGURO.schengen.map((s, i) => {
                  const Icon = SCHENGEN_ICONS[i]
                  return <li key={s}><Icon size={32} /><span>{s}</span></li>
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="cotizacion" aria-label="Solicitar cotización de seguro">
        <div className="wrap form-layout">
          <div>
            <h2>Cotiza tu seguro</h2>
            <p className="split__text">Usa la calculadora para una estimación y envíanos tus datos. Un asesor confirma el plan y el precio contigo. No emitimos pólizas ni cobramos en línea.</p>
          </div>
          <InsuranceForm estimate={estimate} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="seguro-faq-title">
        <div className="wrap faq-layout-narrow">
          <h2 id="seguro-faq-title">Preguntas frecuentes</h2>
          <Faq items={SEGURO.faq} />
        </div>
      </section>
    </>
  )
}
