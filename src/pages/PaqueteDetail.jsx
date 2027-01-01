import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChevronRight, Car } from '../components/Icons/index.jsx'
import SectionNav from '../components/SectionNav/SectionNav.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import PackageForm from '../components/Forms/PackageForm.jsx'
import { IncludeExclude, Pending } from '../components/ui/Blocks.jsx'
import PayInSteps from '../components/ui/PayInSteps.jsx'
import useTimedSlides from '../hooks/useTimedSlides.js'
import SlideControls from '../components/ui/SlideControls.jsx'
import TripFareSummary from '../components/ui/TripFareSummary.jsx'
import TripPostcard from '../components/TripPostcard/TripPostcard.jsx'
import { postcards } from '../data/postcards.js'
import { dateProblem } from '../lib/forms.js'
import { getPaquete } from '../data/paquetes.js'
import { smaller } from '../data/images.js'
import CountryFlag from '../components/ui/CountryFlag.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import NotFound from './NotFound.jsx'
import './pages.css'

function PackageGallery({ trip }) {
  const { index, change, duration } = useTimedSlides(trip.gallery.length)
  const tripLength = trip.duration.match(/(\d+)\s*días?\s*\/\s*(\d+)\s*noches?/i)
  return (
    <div className="pkg-gallery on-blue">
      {trip.gallery.map((photo, i) => (
        <SmartImage key={photo.src} src={photo.src} alt={photo.alt}
          aria-hidden={index !== i} fetchPriority={i === 0 ? 'high' : 'low'}
          className={`pkg-gallery__photo smart-img--dark${index === i ? ' is-current' : ''}`} />
      ))}
      <div className={`pkg-gallery__copy${trip.code === 'PTY' ? ' pkg-gallery__copy--compact' : ''}`}>
        <div className="pkg-gallery__heading">
          <p><CountryFlag code={trip.flag} width={32} decorative />{trip.place}</p>
          <h1 id="pkg-title">{trip.name}</h1>
          {trip.code !== 'PTY' && <p>{trip.tagline}</p>}
          {trip.code !== 'PTY' && trip.lead && <p>{trip.lead}</p>}
        </div>
        {trip.code === 'PTY' && tripLength && (
          <div className="pkg-gallery__duration" aria-label={trip.duration}>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
              {tripLength[1]}
            </span>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" /></svg>
              {tripLength[2]}
            </span>
          </div>
        )}
      </div>
      <SlideControls index={index} count={trip.gallery.length} label="Fotos del paquete" item="Foto" change={change} duration={duration} />
    </div>
  )
}

// Plantilla de detalle de paquete (§6, lámina 09).
export default function PaqueteDetail() {
  const { slug } = useParams()
  const p = getPaquete(slug)
  const journey = useLocation().state?.journey
  const [origin, setOrigin] = useState(journey?.city === 'Quito' ? 'UIO' : 'GYE')
  const date = journey?.date && !dateProblem(journey.date) ? journey.date : ''
  usePageMeta({
    title: p ? `${p.name} desde $${p.price} | Book&Travel` : 'Página no encontrada | Book&Travel',
    description: p ? `${p.name}: ${p.duration}, salidas desde Guayaquil o Quito. Desde $${p.price} por persona.` : '',
  })
  if (!p) return <NotFound />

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
            <PackageGallery key={p.slug} trip={p} />
            <TripFareSummary trip={p} origin={origin} onOriginChange={setOrigin} />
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
              <SmartImage src={p.itineraryPhoto.src} alt="" className="itinerary-section__photo" loading="lazy" />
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
          <SmartImage src={p.transferPhoto.src} alt={p.transferPhoto.alt} className="home-ride__img" loading="lazy" />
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


      <PayInSteps withTransfer={false} photo={p.paymentPhoto} />

      <section className="section" id="cotizar" aria-label="Cotizar paquete">
        <div className="wrap form-layout">
          <div>
            <h2>Cotiza {p.name}</h2>
            <p className="split__text">La cotización es gratuita. Un asesor verifica tarifa y disponibilidad; si no hay cupo, te propone otras fechas o alternativas.</p>
            <p className="fine">Enviar el formulario no confirma una reserva.</p>
          </div>
          <PackageForm paquete={p} key={p.slug} preferredOrigin={origin} onOriginChange={setOrigin}
            initialDate={date} initialTravelers={Number(journey?.people) || 2} />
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
