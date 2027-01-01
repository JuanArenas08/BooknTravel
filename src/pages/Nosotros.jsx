import { Link } from 'react-router-dom'
import { ChevronRight } from '../components/Icons/index.jsx'
import { Quotes } from '../components/Icons/index.jsx'
import { motion, useReducedMotion } from 'motion/react'
import ValueArt from '../components/Art/ValueArt.jsx'
import OfficeMap from '../components/OfficeMap/OfficeMap.jsx'
import Button from '../components/Button/Button.jsx'
import AgencyPurpose from '../components/AgencyPurpose/AgencyPurpose.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import { NOSOTROS } from '../data/content.js'
import { SITE } from '../data/site.js'
import HistoryRoute from '../components/Art/HistoryRoute.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'
import './Nosotros.css'

const VALUE_LINES = {
  Confianza: 'Información clara para que decidas con tranquilidad.',
  Transparencia: 'Precios y condiciones por escrito, desde el inicio.',
  Profesionalismo: 'Agencia formal, con factura y contrato.',
  Compromiso: 'Te acompañamos hasta el resultado oficial.',
  Empatía: 'Escuchamos tu caso antes de recomendarte algo.',
  'Pasión por viajar': 'Nos encanta ayudarte a conocer el mundo.',
}

const TIMELINE = [
  { when: '2022', art: 'inicio', title: 'Primeros pasos en turismo', what: 'Génesis Espinoza, graduada en Turismo, inicia su trayectoria en el sector turístico.' },
  { when: 'Octubre 2024', art: 'apertura', title: 'Nace Book&Travel', what: 'La agencia abre sus puertas en Guayaquil.' },
  { when: 'Hoy', art: 'hoy', title: 'Presencial y virtual', what: 'Oficina en el centro de Guayaquil y atención virtual en todo Ecuador.' },
]

export default function Nosotros() {
  const reduce = useReducedMotion()
  usePageMeta({
    title: 'Nosotros | Book&Travel, agencia de viajes en Guayaquil',
    description: 'Book&Travel nació en octubre de 2024 de la mano de Génesis Espinoza, graduada en Turismo con experiencia en el sector desde 2022.',
  })
  return (
    <>
      <section className="ab-hero">
        <div className="wrap ab-hero__grid">
          <div>
            <nav aria-label="Ruta de navegación" className="crumbs crumbs--dark">
              <ol>
                <li><Link to="/">Inicio</Link></li>
                <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Nosotros</span></li>
              </ol>
            </nav>
            <h1>{NOSOTROS.title}</h1>
            <p className="lead ab-hero__lead">{NOSOTROS.intro}</p>
            <div className="cta-row">
              <Button to="/contacto" variant="primary">
                Visítanos en la oficina
              </Button>
              <Link to="/registros-permisos" className="link-cta">
                Conoce nuestros permisos <ChevronRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="ab-founder">
            <SmartImage src={import.meta.env.BASE_URL + 'photos/genesis-espinoza.webp'} alt="Lic. Génesis Espinoza, fundadora de Book&Travel" fetchPriority="high" />
            <figcaption>
              <strong>Lic. Génesis Espinoza</strong>
              <span>Fundadora de Book&Travel</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="hist-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="hist-title">Nuestra historia.</h2>
            <p>La pasión detrás de Book&Travel.</p>
          </div>
          <HistoryRoute stops={TIMELINE} />
          <div className="ab-story">
            <div className="ab-story__text">
              {NOSOTROS.story.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <blockquote className="ab-quote">
              <Quotes size={40} weight="duotone" aria-hidden="true" />
              <p>{NOSOTROS.quote}</p>
              <footer>Génesis Espinoza</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <AgencyPurpose />

      <section className="section section--tint" aria-labelledby="val-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="val-title">Lo que nos mueve.</h2>
          </div>
          <ul className="ab-values">
            {NOSOTROS.values.map((v, i) => (
              <motion.li
                key={v}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="ab-values__art">
                  <ValueArt name={v} />
                </div>
                <h3>{v}</h3>
                <p>{VALUE_LINES[v]}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="ofi-title">
        <div className="wrap ab-office">
          <div>
            <h2 id="ofi-title">Visítanos en el centro de Guayaquil.</h2>
            <p className="lead">Te atendemos en persona o de forma virtual, con factura, contrato y acompañamiento en cada etapa.</p>
            <p className="ab-office__addr">
              <span>
                {SITE.address}
                <small>{SITE.reference}</small>
              </span>
            </p>
            <Button href={SITE.maps} variant="secondary">
              Cómo llegar
            </Button>
          </div>
          <OfficeMap />
        </div>
      </section>

    </>
  )
}
