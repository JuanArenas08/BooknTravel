import { Link, useParams } from 'react-router-dom'
import { CalendarDays, ChevronRight, Car, Clock, MapPin, PlaneTakeoff } from '../components/Icons/index.jsx'
import SectionNav from '../components/SectionNav/SectionNav.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import PackageForm from '../components/Forms/PackageForm.jsx'
import { IncludeExclude, Pending } from '../components/ui/Blocks.jsx'
import PayInSteps from '../components/ui/PayInSteps.jsx'
import TripFareSummary from '../components/ui/TripFareSummary.jsx'
import TripPostcard from '../components/TripPostcard/TripPostcard.jsx'
import { postcards } from '../data/postcards.js'
import { getPaquete } from '../data/paquetes.js'
import { IMAGES, smaller } from '../data/images.js'
import SmartImage from '../components/ui/SmartImage.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import NotFound from './NotFound.jsx'
import './pages.css'

// Plantilla de detalle de paquete (§6, lámina 09).
export default function PaqueteDetail() {
  const { slug } = useParams()
  const p = getPaquete(slug)
  usePageMeta({
    title: p ? `${p.name} desde $${p.price} | Book&Travel` : 'Página no encontrada | Book&Travel',
    description: p ? `${p.name}: ${p.duration}, salidas desde Guayaquil o Quito. Desde $${p.price} por persona.` : '',
  })
  if (!p) return <NotFound />

  const [main, ...rest] = p.gallery
  return (
    <>
      <section className="pkg-hero" aria-labelledby="pkg-title">
        <div className="wrap">
          <nav aria-label="Ruta de navegación" className="crumbs crumbs--dark">
            <ol>
              <li><Link to="/">Inicio</Link></li>
              <li><ChevronRight size={14} aria-hidden="true" /><Link to="/paquetes">Paquetes</Link></li>
              <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{p.name}</span></li>
            </ol>
          </nav>
          <div className="pkg-hero__grid">
            <div className={`pkg-gallery ${rest.length ? '' : 'pkg-gallery--single'}`}>
              <SmartImage src={main.src} alt={main.alt} className="pkg-gallery__main" fetchPriority="high" />
              {rest.slice(0, 3).map((g) => (
                <SmartImage key={g.src} src={smaller(g, 700).src} alt={g.alt} className="pkg-gallery__thumb" loading="lazy" />
              ))}
            </div>
            <div className="pkg-summary">
              <p className="pkg-summary__route tabular">
                GYE / UIO <PlaneTakeoff size={18} aria-hidden="true" /> {p.code}
              </p>
              <h1 id="pkg-title">{p.name}</h1>
              <p className="pkg-summary__tag">{p.tagline}</p>
              {p.lead && <p>{p.lead}</p>}
              <ul className="pkg-summary__facts">
                <li><Clock size={18} aria-hidden="true" /> {p.duration}</li>
                <li><MapPin size={18} aria-hidden="true" /> {p.place}</li>
                <li><CalendarDays size={18} aria-hidden="true" /> Salidas desde Guayaquil o Quito</li>
              </ul>
              <div className="pkg-summary__price">
                <span>desde</span>
                <strong className="tabular">${p.price}</strong>
                <span>por persona</span>
              </div>
              <p className="fine">Precio referencial sujeto a fechas, base de ocupación y disponibilidad. El asesor confirma la tarifa final.</p>
              {p.excludesNote || p.slug === 'panama-ciudad-compras' ? (
                <div className="pkg-summary__costs">
                  <strong>Pagos aparte</strong>
                  <p>{p.excludesNote || 'Las entradas al Canal y a la Zona Libre, así como almuerzos y cenas, no están incluidas.'}</p>
                </div>
              ) : null}
              <Button href="#cotizar" variant="primary" className="btn--block">
                Cotiza tu viaje
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SectionNav
        sections={[
          ...(p.moments ? [{ id: 'mom', label: 'Lo que vivirás' }] : []),
          { id: 'inc', label: 'Qué incluye' },
          ...(p.extras?.length ? [{ id: 'ext', label: 'Opcionales' }] : []),
          { id: 'cotizar', label: 'Cotizar' },
        ]}
      />

      {p.moments && (
        <section className="section section--slim moments-sec" id="mom" aria-labelledby="mom-title">
          <div className="wrap">
            <h2 id="mom-title" className="moments__title">Lo que vivirás</h2>
            <ul className={`moments moments--${p.moments.length}`}>
              {p.moments.map((m) => (
                <li key={m.title} className="moment">
                  {m.img ? (
                    <SmartImage src={smaller(m.img, 900).src} alt={m.img.alt} className="moment__img" loading="lazy" />
                  ) : (
                    <Pending title="Foto pendiente" style={{ position: 'absolute', inset: 0, borderRadius: 0 }}>
                      {m.title}
                    </Pending>
                  )}
                  <span className="moment__cap">
                    <strong>{m.title}</strong>
                    <span>{m.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="inc" aria-labelledby="inc-title">
        {postcards[p.slug] ? (
          <TripPostcard key={p.slug} photo={postcards[p.slug]} place={p.place} code={p.code} duration={p.duration} />
        ) : (
          <h2 className="wrap" id="inc-title">Tu viaje en detalle</h2>
        )}
        <div className="wrap trip-details__body">
          <TripFareSummary trip={p} />
          <IncludeExclude includes={p.includes} excludes={p.excludes} note={p.excludesNote} packageName={p.name} />
        </div>
      </section>

      {p.itinerary && (
        <section className="section itinerary-section" aria-labelledby="itin-title">
          <div className="wrap itinerary-section__layout">
            <div className="itinerary-section__intro">
              <p className="itinerary-section__label">{p.place} · {p.duration}</p>
              <h2 id="itin-title">Un viaje,<br />día a día.</h2>
              <p className="itinerary-section__note">Itinerario base. {p.itineraryNote}</p>
              <SmartImage src={smaller(p.gallery[p.gallery.length - 1], 900).src} alt="" className="itinerary-section__photo" loading="lazy" />
            </div>
            <ol className="itinerary">
              {p.itinerary.map(([day, text], index) => (
                <li key={day}>
                  <span className="itinerary__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3 className="itinerary__day">{day}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {p.resorts && (
        <section className="section section--tint resort-selection" aria-labelledby="resort-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="resort-title">Elige un resort para tu forma de viajar</h2>
              <p>¿Viajas en familia, en pareja o con amigos? Compara los estilos y cuéntanos qué estancia buscas.</p>
            </div>
            <ul className="resorts">
              {p.resorts.map((r) => (
                <li key={r.key}>
                  <h3>{r.name}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
            <div className="resort-selection__footer">
              <p>El hotel, las instalaciones y los servicios se confirman en tu cotización.</p>
              <Button href="#cotizar" variant="primary">Recomiéndame un resort</Button>
            </div>
          </div>
        </section>
      )}

      {p.extras?.length > 0 && (
        <section className="section" id="ext" aria-labelledby="extras-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="extras-title">Actividades opcionales</h2>
              <p>Sujetas a disponibilidad y con costo adicional. Te las cotizamos junto a tu paquete.</p>
            </div>
            <ul className={`acts ${p.extras.length === 1 ? 'acts--single' : ''}`}>
              {p.extras.map((x) => {
                const img = x.img ? smaller(x.img, 640) : null
                return (
                  <li key={x.name} className="act">
                    <figure className="act__photo">
                      {img ? <SmartImage src={img.src} alt={img.alt} className="act__img" loading="lazy" decoding="async" width="640" height="420" /> : <span className="act__nophoto" />}
                    </figure>
                    <div className="act__body">
                      <h3>{x.name}</h3>
                      <p>{x.text}</p>
                      <a
                        href="#cotizar"
                        className="act__cta"
                        onClick={(e) => {
                          e.preventDefault()
                          document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                      >
                        Cotizar con mi paquete <ChevronRight size={16} />
                      </a>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="section section--slim" aria-labelledby="traslado-mini">
        <div className="wrap home-ride">
          <SmartImage src={smaller(IMAGES.peopleTraslado, 900).src} alt={IMAGES.peopleTraslado.alt} className="home-ride__img" loading="lazy" />
          <div className="home-ride__text">
            <span className="home-ride__tag">
              <Car size={20} /> Incluido en tu paquete
            </span>
            <h2 id="traslado-mini">¡Tu viaje comienza desde casa!</h2>
            <p>Te recogemos en tu domicilio, te llevamos al aeropuerto de Guayaquil y te traemos de vuelta, sin costo adicional.</p>
            <p className="fine">Aplica si vives en Guayaquil, Durán o Samborondón y sales y regresas por Guayaquil.</p>
          </div>
        </div>
      </section>


      <PayInSteps withTransfer={false} />

      <section className="section" id="cotizar" aria-label="Cotizar paquete">
        <div className="wrap form-layout">
          <div>
            <h2>Cotiza {p.name}</h2>
            <p className="split__text">La cotización es gratuita. Un asesor verifica tarifa y disponibilidad; si no hay cupo, te propone otras fechas o alternativas.</p>
            <p className="fine">Enviar el formulario no confirma una reserva.</p>
          </div>
          <PackageForm paquete={p} key={p.slug} />
        </div>
      </section>

      {p.faq?.length > 0 && (
        <section className="section section--tint" aria-labelledby="pfaq-title">
          <div className="wrap faq-layout-narrow">
            <h2 id="pfaq-title">Preguntas frecuentes</h2>
            <Faq items={p.faq} />
          </div>
        </section>
      )}
    </>
  )
}
