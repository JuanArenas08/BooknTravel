import { useState } from 'react'
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number'
import { useReducedMotion } from 'motion/react'
import { estimateTotal, formatUSD } from '../lib/insurance.js'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, ArrowRight } from '../components/Icons/index.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import VisaForm from '../components/Forms/VisaForm.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import Flag, { VISA_FLAG } from '../components/Art/Flags.jsx'
import { getVisa } from '../data/visas.js'
import { IMAGES } from '../data/images.js'
import { SEGURO } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import NotFound from './NotFound.jsx'
import SectionNav from '../components/SectionNav/SectionNav.jsx'
import './pages.css'
import '../components/ui/Blocks.css'
import './visa-detail.css'
import { VisaFee, VisaFacts, VisaServices, VisaProcess } from '../components/VisaPresentation/VisaPresentation.jsx'

const PLACE = { americana: 'Estados Unidos', esta: 'Estados Unidos', schengen: 'Espacio Schengen', alemania: 'Alemania' }

function SchengenQuote() {
  const [days, setDays] = useState(15)
  const reduce = useReducedMotion()
  const total = estimateTotal(days, 1)
  return (
    <section className="section section--slim" id="seguro" aria-labelledby="seguro-title">
      <div className="wrap">
        <div className="vd-ins">
          <div className="vd-ins__copy">
            <h2 id="seguro-title">Seguro para tu visa Schengen</h2>
            <p>Desde <strong>{formatUSD(SEGURO.dailyRate)}</strong> por día y persona</p>
            <p>Incluye el certificado obligatorio para tu visa, asistencia médica con una cobertura mínima de 30.000 € y repatriación durante tu estancia.</p>
          </div>
          <div className="vd-ins__estimate">
            <p id="duration-label">¿Cuántos días vas a viajar?</p>
            <div role="group" aria-labelledby="duration-label">
              {[7, 15, 30].map(value => (
                <button key={value} type="button" aria-pressed={days === value} onClick={() => setDays(value)}>{value} días</button>
              ))}
            </div>
            <p aria-live="polite" aria-atomic="true">
              <strong aria-hidden="true">${reduce ? total.toFixed(2) : <SlidingNumber number={total} decimalPlaces={2} />}</strong>
              <span className="sr-only">{formatUSD(total)}</span>
              <span>Estimado por persona<br />para {days} días de viaje</span>
            </p>
            <Button to={'/seguros?dias=' + days} iconEnd={<ArrowRight />}>Cotizar mi seguro</Button>
            <small>Puedes ajustar los días y viajeros al cotizar.</small>
          </div>
        </div>
      </div>
    </section>
  )
}

// Plantilla común de detalle de visa (§5.8, lámina 08).
export default function VisaDetail() {
  const { slug } = useParams()
  const visa = getVisa(slug)
  usePageMeta({
    title: visa ? `${visa.name}: asesoría | Book&Travel` : 'Página no encontrada | Book&Travel',
    description: visa ? `${visa.intro} Honorarios desde $${visa.student} para estudiantes.` : '',
  })
  if (!visa) return <NotFound />

  const flag = VISA_FLAG[visa.slug]

  return (
    <>
      {/* Encabezado con foto del destino y bandera */}
      <section className="page-hero vd-hero on-blue">
        {visa.image && <SmartImage src={visa.image.src} alt="" className="vd-hero__bg" fetchPriority="high" />}
        <span className="vd-hero__shade" aria-hidden="true" />
        <div className="wrap page-hero__grid vd-hero__grid">
          <div>
            <nav aria-label="Ruta de navegación" className="crumbs">
              <ol>
                <li>
                  <Link to="/">Inicio</Link>
                </li>
                <li>
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link to="/visas">Visas</Link>
                </li>
                <li>
                  <ChevronRight size={14} aria-hidden="true" />
                  <span aria-current="page">{visa.name}</span>
                </li>
              </ol>
            </nav>
            <div className="vd-hero__place">
              {flag && <Flag code={flag} width={32} className="vd-hero__flag" />}
              <span>{PLACE[visa.slug]}</span>
            </div>
            <h1>{visa.name}</h1>
            <p className="page-hero__lead">{visa.slug === 'esta' ? visa.intro : visa.short}</p>
          </div>

          <VisaFee visa={visa} />
        </div>
      </section>

      <SectionNav
        sections={[
          { id: 'datos', label: 'Datos clave' },
          { id: 'incluye', label: 'Qué incluye' },
          { id: 'proceso', label: 'Proceso' },
          { id: 'solicitud', label: 'Solicitar' },
          ...(visa.faq.length ? [{ id: 'preguntas', label: 'Preguntas frecuentes' }] : []),
        ]}
      />

      <VisaFacts visa={visa} />
      <VisaServices visa={visa} />

      {/* Visita familiar (Alemania) */}
      {visa.special && (
        <section className="section" aria-labelledby="special-title">
          <div className="wrap vd-family">
            <div className="vd-family__visual">
              <SmartImage src={IMAGES.berlinCentro.src} alt={IMAGES.berlinCentro.alt} className="visa-family-photo" loading="lazy" />
            </div>
            <div>
              <h2 id="special-title">{visa.special.title}</h2>
              <p className="lead vd-family__lead">Te ayudamos con los dos documentos que suele pedir el consulado.</p>
              <div className="vd-docs">
                <article>
                  <h3>Carta de invitación</h3>
                  <p>Tu anfitrión explica la visita. Revisamos que esté completa.</p>
                </article>
                <article>
                  <h3 lang="de">Verpflichtungserklärung</h3>
                  <p>Compromiso formal de cubrir tus gastos. La gestiona tu anfitrión en Alemania, cuando corresponda.</p>
                </article>
              </div>
            </div>
          </div>
        </section>
      )}

      {visa.insurance && <SchengenQuote />}

      <VisaProcess visa={visa} />

      <section className="section section--tint" id="solicitud" aria-label="Solicitar asesoría">
        <div className="wrap form-layout">
          <div>
            <h2>Solicita tu asesoría de {visa.name}</h2>
            <p className="split__text">Completa tus datos y continúa en WhatsApp para revisar y enviar tu consulta. No te pediremos documentos por este formulario.</p>
            <p className="fine">Tasas externas separadas. Sin garantía de aprobación.</p>
            <p className="vd-air">
              ¿Prefieres hablar? <Link to="/contacto">Visítanos o escríbenos</Link>.
            </p>
          </div>
          <VisaForm defaultService={visa.slug} key={visa.slug} />
        </div>
      </section>

      {visa.faq.length > 0 && (
        <section className="section" id="preguntas" aria-labelledby="visa-faq-title">
          <div className="wrap vd-faq">
            <div>
              <h2 id="visa-faq-title">Preguntas frecuentes</h2>
              <p className="fine">La aprobación depende exclusivamente de la autoridad competente.</p>
            </div>
            <Faq items={visa.faq} />
          </div>
        </section>
      )}
    </>
  )
}
