import { Link } from 'react-router-dom'
import { ChevronRight, FileText, MapPin, Receipt, Users } from '../Icons/index.jsx'
import { CheckCircle, XCircle } from '../Icons/index.jsx'
import Button from '../Button/Button.jsx'
import { WhatsAppIcon } from './Icons.jsx'
import { CONFIG, whatsappLink } from '../../data/site.js'
import SmartImage from './SmartImage.jsx'
import './Blocks.css'

/** Encabezado azul de páginas internas, con migas de pan. */
export function PageHero({ crumbs = [], title, lead, children, aside, background }) {
  return (
    <section className="page-hero on-blue">
      {background && <SmartImage className="page-hero__background smart-img--dark" src={background.src} alt="" fetchPriority="high" />}
      <div className="wrap page-hero__grid">
        <div>
          {crumbs.length > 0 && (
            <nav aria-label="Ruta de navegación" className="crumbs">
              <ol>
                <li>
                  <Link to="/">Inicio</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label}>
                    <ChevronRight size={14} aria-hidden="true" />
                    {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1>{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children && <div className="page-hero__actions">{children}</div>}
        </div>
        {aside && <div className="page-hero__aside">{aside}</div>}
      </div>
    </section>
  )
}

/** Franja de confianza (§4.3). No afirma inspección aprobada. */
export function TrustStrip() {
  const items = [
    { icon: <FileText size={22} />, title: 'Agencia formal', text: 'Agencia de Viajes Dual con RUC' },
    { icon: <MapPin size={22} />, title: 'Oficina física', text: 'Centro de Guayaquil' },
    { icon: <Receipt size={22} />, title: 'Factura y contrato', text: 'En todos los paquetes' },
    { icon: <Users size={22} />, title: 'Atención personalizada', text: 'Presencial o virtual' },
  ]
  return (
    <ul className="trust">
      {items.map((i) => (
        <li key={i.title}>
          <span className="trust__icon" aria-hidden="true">
            {i.icon}
          </span>
          <span>
            <strong>{i.title}</strong>
            <span>{i.text}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Dos columnas Incluye / No incluye. */
export function IncludeExclude({ includes, excludes, excludesTitle = 'No incluye', note }) {
  return (
    <div className="inc-exc">
      <div className="inc-exc__col">
        <div className="inc-exc__header">
          <CheckCircle size={28} weight="duotone" aria-hidden="true" />
          <div><h3>Incluye</h3><p>Servicios incluidos en tu paquete</p></div>
        </div>
        <ul className="checks">
          {includes.map((x) => (
            <li key={x}>
              <CheckCircle size={22} weight="duotone" aria-hidden="true" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="inc-exc__col inc-exc__col--out">
        <div className="inc-exc__header">
          <XCircle size={28} weight="duotone" aria-hidden="true" />
          <div><h3>{excludesTitle}</h3><p>Ten en cuenta estos gastos y servicios</p></div>
        </div>
        <ul className="crosses">
          {excludes.map((x) => (
            <li key={x}>
              <XCircle size={22} weight="duotone" aria-hidden="true" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
        {note && <p className="fine inc-exc__note">{note}</p>}
      </div>
    </div>
  )
}

/** Recuadro "contenido pendiente": solo en modo vista previa. */
export function Pending({ title, children, style }) {
  if (!CONFIG.showPlaceholders) return null
  return (
    <div className="pending" style={style}>
      <p>
        <strong>{title}</strong>
        {children}
      </p>
    </div>
  )
}

/** Cierre de página con acción. */
export function ClosingCta({ title = '¿Listo para tu próximo viaje?', text = 'Escríbenos y un asesor te ayuda a elegir. Cotizar no tiene costo.' }) {
  return (
    <section className="closing on-blue">
      <div className="wrap closing__row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="closing__actions">
          <Button href={whatsappLink()} variant="primary" icon={<WhatsAppIcon />}>
            Escríbenos por WhatsApp
          </Button>
          <Button to="/contacto" variant="ghost-light">
            Visítanos en la oficina
          </Button>
        </div>
      </div>
    </section>
  )
}
