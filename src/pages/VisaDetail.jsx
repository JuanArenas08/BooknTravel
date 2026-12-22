import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronRight } from '../components/Icons/index.jsx'
import {
  AirplaneTilt,
  ArrowRight,
  ArrowsClockwise,
  ArrowsLeftRight,
  Bed,
  Bell,
  CalendarCheck,
  CalendarDots,
  ChatsCircle,
  CheckCircle,
  ClipboardText,
  CreditCard,
  Envelope,
  FileText,
  FolderOpen,
  HandCoins,
  Hourglass,
  IdentificationCard,
  ListChecks,
  MagnifyingGlass,
  MapTrifold,
  PaperPlaneTilt,
  SealCheck,
  ShieldCheck,
  UserFocus,
  UsersThree,
} from '../components/Icons/index.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import VisaForm from '../components/Forms/VisaForm.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import Flag, { VISA_FLAG } from '../components/Art/Flags.jsx'
import { getVisa } from '../data/visas.js'
import { IMAGES, smaller } from '../data/images.js'
import { SEGURO } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import NotFound from './NotFound.jsx'
import SectionNav from '../components/SectionNav/SectionNav.jsx'
import './pages.css'
import '../components/ui/Blocks.css'
import './visa-detail.css'

const ease = [0.16, 1, 0.3, 1]
const PLACE = { americana: 'Estados Unidos', esta: 'Estados Unidos', schengen: 'Espacio Schengen', alemania: 'Alemania' }

// Ícono por palabra clave de cada servicio incluido.
const INCLUDE_ICONS = [
  [/perfil|elegibilidad/i, UserFocus],
  [/requisito/i, ListChecks],
  [/formulario|ds-160/i, ClipboardText],
  [/pago|tasa/i, CreditCard],
  [/cita|agendamiento/i, CalendarCheck],
  [/revisión documental/i, MagnifyingGlass],
  [/reserva/i, Bed],
  [/itinerario/i, MapTrifold],
  [/carpeta/i, FolderOpen],
  [/entrevista/i, ChatsCircle],
  [/preparación/i, ChatsCircle],
  [/seguro/i, ShieldCheck],
  [/seguimiento/i, Bell],
  [/resultado/i, SealCheck],
]
const iconFor = (text) => INCLUDE_ICONS.find(([re]) => re.test(text))?.[1] || CheckCircle

const FACT_ICONS = { Vigencia: CalendarDots, Estancia: CalendarDots, Entradas: ArrowsLeftRight, Plazos: Hourglass, 'Visita familiar': UsersThree }

const STEPS = [
  [PaperPlaneTilt, 'Nos escribes', 'Formulario o WhatsApp.'],
  [UserFocus, 'Revisamos tu perfil', 'Te explicamos condiciones y honorarios.'],
  [HandCoins, 'Pagas y empezamos', 'Con factura.'],
  [ArrowsClockwise, 'Seguimiento', 'Hasta el resultado oficial.'],
]

/** Viaje de la carta de invitación: Ecuador → Alemania. */
function FamilyVisitArt() {
  return (
    <svg viewBox="0 0 420 200" className="vd-family__art" aria-hidden="true">
      <path d="M90 120 C170 30 250 30 330 120" fill="none" stroke="#ecba53" strokeWidth="3" strokeDasharray="6 8" />
      <g className="vd-family__letter">
        <rect x="-22" y="-15" width="44" height="30" rx="4" fill="#fff" stroke="#2e4869" strokeWidth="3" />
        <path d="M-22 -13 L0 4 L22 -13" fill="none" stroke="#2e4869" strokeWidth="3" />
      </g>
      {[
        [40, 'EC'],
        [280, 'DE'],
      ].map(([x, code]) => (
        <g key={code} transform={`translate(${x} 92)`}>
          <ellipse cx="50" cy="96" rx="56" ry="7" fill="#1a2b40" opacity=".08" />
          <rect x="10" y="40" width="80" height="54" rx="6" fill="#fff" stroke="#2e4869" strokeWidth="3" />
          <path d="M0 44 L50 4 L100 44" fill={code === 'EC' ? '#ecba53' : '#5b7fa8'} stroke="#2e4869" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="62" width="20" height="32" rx="2" fill="#2e4869" />
          <rect x="18" y="54" width="14" height="14" rx="2" fill="#bcd3ea" />
          <rect x="68" y="54" width="14" height="14" rx="2" fill="#bcd3ea" />
        </g>
      ))}
    </svg>
  )
}

// Plantilla común de detalle de visa (§5.8, lámina 08).
export default function VisaDetail() {
  const { slug } = useParams()
  const reduce = useReducedMotion()
  const visa = getVisa(slug)
  usePageMeta({
    title: visa ? `${visa.name}: asesoría | Book&Travel` : 'Página no encontrada | Book&Travel',
    description: visa ? `${visa.intro} Honorarios desde $${visa.student} para estudiantes.` : '',
  })
  if (!visa) return <NotFound />

  const flag = VISA_FLAG[visa.slug]
  const rise = (i = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.5, delay: i * 0.05, ease },
  })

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
              {flag && <Flag code={flag} width={58} wave className="vd-hero__flag" />}
              <span>{PLACE[visa.slug]}</span>
            </div>
            <h1>{visa.name}</h1>
            <p className="page-hero__lead">{visa.slug === 'esta' ? visa.intro : visa.short}</p>
          </div>

          <div className="vd-fee">
            <p className="vd-fee__label">Honorarios por solicitante</p>
            <div className="vd-fee__row">
              <span>General</span>
              <strong className="tabular">${visa.general}</strong>
            </div>
            <span className="vd-fee__bar">
              <motion.span initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease }} />
            </span>
            <div className="vd-fee__row">
              <span>
                Estudiante <em>−50%</em>
              </span>
              <strong className="tabular vd-fee__stu">${visa.student}</strong>
            </div>
            <span className="vd-fee__bar vd-fee__bar--half">
              <motion.span initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.15, ease }} />
            </span>
            <ul className="vd-fee__meta">
              <li>
                <CheckCircle size={18} weight="fill" aria-hidden="true" /> {visa.includes.length} servicios incluidos
              </li>
              <li>
                <IdentificationCard size={18} weight="fill" aria-hidden="true" /> Tasas consulares aparte
              </li>
            </ul>
            <Button href="#solicitud" variant="primary" className="btn--block" iconEnd={<ArrowRight />}>
              Solicitar asesoría
            </Button>
          </div>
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

      {/* Datos clave */}
      <section className="section section--slim" id="datos" aria-labelledby="datos-title">
        <div className="wrap">
          <h2 id="datos-title" className="sr-only">Datos clave</h2>
          <ul className="vd-facts">
            {visa.facts.map((f, i) => {
              const Icon = FACT_ICONS[f.label] || FileText
              return (
                <motion.li key={f.label} {...rise(i)}>
                  <span className="vd-facts__ic">
                    <Icon size={26} weight="duotone" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="vd-facts__label">{f.label}</span>
                    <strong>{f.value}</strong>
                  </span>
                </motion.li>
              )
            })}
          </ul>
          <p className="fine vd-facts__note">Referencias generales. La autoridad decide las condiciones.</p>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="section section--tint" id="incluye" aria-labelledby="incluye-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="incluye-title">Qué incluye la asesoría.</h2>
            <p>
              {visa.includes.length} servicios por ${visa.general}. Tú solo llevas tus documentos.
            </p>
          </div>
          <ul className="vd-inc">
            {visa.includes.map((x, i) => {
              const Icon = iconFor(x)
              return (
                <motion.li key={x} {...rise(i)}>
                  <span className="vd-inc__ic">
                    <Icon size={28} weight="duotone" aria-hidden="true" />
                  </span>
                  <span>{x}</span>
                </motion.li>
              )
            })}
          </ul>
          <div className="vd-out">
            <p className="vd-out__title">Pagas aparte</p>
            <ul>
              {visa.excludes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          {visa.note && <p className="fine vd-out__note">{visa.note}</p>}
        </div>
      </section>

      {/* Visita familiar (Alemania) */}
      {visa.special && (
        <section className="section" aria-labelledby="special-title">
          <div className="wrap vd-family">
            <div className="vd-family__visual">
              <FamilyVisitArt />
              <div className="vd-family__flags" aria-hidden="true">
                <span>
                  <Flag code="EC" width={34} /> Tú
                </span>
                <span>
                  <Flag code="DE" width={34} /> Tu anfitrión
                </span>
              </div>
            </div>
            <div>
              <h2 id="special-title">{visa.special.title}</h2>
              <p className="lead vd-family__lead">Te ayudamos con los dos documentos que suele pedir el consulado.</p>
              <div className="vd-docs">
                <article>
                  <Envelope size={30} weight="duotone" aria-hidden="true" />
                  <h3>Carta de invitación</h3>
                  <p>Tu anfitrión explica la visita. Revisamos que esté completa.</p>
                </article>
                <article>
                  <FileText size={30} weight="duotone" aria-hidden="true" />
                  <h3 lang="de">Verpflichtungserklärung</h3>
                  <p>Compromiso formal de cubrir tus gastos. La gestiona tu anfitrión en Alemania, cuando corresponda.</p>
                </article>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seguro Schengen */}
      {visa.insurance && (
        <section className="section section--slim" aria-labelledby="seguro-title">
          <div className="wrap">
            <div className="vd-ins on-blue">
              <div className="vd-ins__art" aria-hidden="true">
                <ShieldCheck size={88} weight="duotone" />
                <Flag code="EU" width={46} className="vd-ins__eu" />
              </div>
              <div className="vd-ins__copy">
                <h2 id="seguro-title">¿Necesitas el seguro Schengen?</h2>
                <p>Es obligatorio para tu solicitud. Te lo cotizamos.</p>
              </div>
              <ul className="vd-ins__stats">
                <li>
                  <strong className="tabular">EUR 30.000</strong>
                  <span>cobertura médica mínima</span>
                </li>
                <li>
                  <strong className="tabular">${SEGURO.dailyRate.toFixed(2)}</strong>
                  <span>por día y persona</span>
                </li>
              </ul>
              <Button to="/seguros" variant="primary" iconEnd={<ArrowRight />}>
                Cotiza tu seguro
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Proceso */}
      <section className="section" id="proceso" aria-labelledby="proceso-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="proceso-title">Así trabajamos.</h2>
          </div>
          <div className="vd-ready">
            <SmartImage src={smaller(IMAGES.peoplePasaporte, 800).src} alt={IMAGES.peoplePasaporte.alt} className="vd-ready__img" loading="lazy" />
            <div className="vd-ready__text">
              <strong>Llegas a tu cita con todo en orden.</strong>
              <span>Revisamos tu perfil, llenamos los formularios contigo, agendamos la cita y practicamos la entrevista.</span>
            </div>
          </div>
          <ol className="vd-steps">
            {STEPS.map(([Icon, t, d], i) => (
              <motion.li key={t} {...rise(i * 2)}>
                <span className="vd-steps__ic">
                  <Icon size={28} weight="duotone" aria-hidden="true" />
                </span>
                <strong>{t}</strong>
                <span>{d}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" id="solicitud" aria-label="Solicitar asesoría">
        <div className="wrap form-layout">
          <div>
            <h2>Solicita tu asesoría de {visa.name}</h2>
            <p className="split__text">Completa tus datos y continúa en WhatsApp para revisar y enviar tu consulta. No te pediremos documentos por este formulario.</p>
            <p className="fine">Tasas externas separadas. Sin garantía de aprobación.</p>
            <p className="vd-air">
              <AirplaneTilt size={22} weight="duotone" aria-hidden="true" /> ¿Prefieres hablar? <Link to="/contacto">Visítanos o escríbenos</Link>.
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
              <p className="fine">No garantizamos la aprobación: la decisión es exclusiva de la autoridad consular.</p>
            </div>
            <Faq items={visa.faq} />
          </div>
        </section>
      )}
    </>
  )
}
