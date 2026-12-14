import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Binoculars, Compass, MapPin, Quotes } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'motion/react'
import ValueArt from '../components/Art/ValueArt.jsx'
import Button from '../components/Button/Button.jsx'
import IconBadge from '../components/ui/IconBadge.jsx'
import { Pending } from '../components/ui/Blocks.jsx'
import { Testimonials } from '../components/Testimonials/Testimonials.jsx'
import { NOSOTROS } from '../data/content.js'
import { SITE } from '../data/site.js'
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
  { when: '2022', what: 'Génesis Espinoza inicia su trayectoria en el sector turístico.' },
  { when: 'Octubre 2024', what: 'Nace Book&Travel en Guayaquil.' },
  { when: 'Hoy', what: 'Oficina en el centro de Guayaquil y atención virtual en todo Ecuador.' },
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
            <Pending title="Foto profesional de la fundadora" style={{ height: '100%', minHeight: 420, borderRadius: 28 }}>
              Retrato real autorizado.
            </Pending>
            <figcaption>
              <strong>Génesis Espinoza</strong>
              <span>Fundadora, graduada en Turismo</span>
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
          <ol className="ab-time">
            {TIMELINE.map((t) => (
              <li key={t.when}>
                <span className="ab-time__dot" aria-hidden="true" />
                <strong className="ab-time__when">{t.when}</strong>
                <p>{t.what}</p>
              </li>
            ))}
          </ol>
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

      <section className="section" aria-labelledby="mv-title">
        <div className="wrap">
          <h2 id="mv-title" className="sr-only">Misión y visión</h2>
          <div className="ab-mv">
            <article className="ab-mv__card ab-mv__card--blue on-blue">
              <IconBadge icon={Compass} tone="onDark" size="xxl" />
              <h3>Misión</h3>
              <p>{NOSOTROS.mission}</p>
            </article>
            <article className="ab-mv__card">
              <IconBadge icon={Binoculars} size="xxl" />
              <h3>Visión</h3>
              <p>{NOSOTROS.vision}</p>
            </article>
          </div>
        </div>
      </section>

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
              <IconBadge icon={MapPin} />
              <span>
                {SITE.address}
                <small>{SITE.reference}</small>
              </span>
            </p>
            <Button to="/contacto" variant="secondary">
              Cómo llegar
            </Button>
          </div>
          <div className="ab-office__photos">
            {['Fachada del Edificio Bolívar', 'Nuestra oficina', 'Atención a clientes'].map((t) => (
              <Pending key={t} title="Foto real pendiente" style={{ minHeight: 0, height: '100%', borderRadius: 22 }}>
                {t}
              </Pending>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="ntesti-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ntesti-title">¿Qué opinan nuestros clientes?</h2>
          </div>
          <Testimonials />
        </div>
      </section>
    </>
  )
}
