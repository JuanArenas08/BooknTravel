import { Link } from 'react-router-dom'
import { Quotes } from '../Icons/index.jsx'
import { Pending } from '../ui/Blocks.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { smaller, useImageFallback } from '../../data/images.js'
import { GALERIA, TESTIMONIOS, TESTIMONIOS_DEMO } from '../../data/content.js'
import { CONFIG } from '../../data/site.js'
import './Testimonials.css'

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

// Enlace al servicio que usó cada cliente
const serviceLink = (service = '') => {
  const s = service.toLowerCase()
  if (s.includes('americana')) return '/visas/americana'
  if (s.includes('schengen')) return '/visas/schengen'
  if (s.includes('alemania')) return '/visas/alemania'
  if (s.includes('punta cana')) return '/paquetes/punta-cana'
  if (s.includes('galápagos')) return '/paquetes/galapagos-elemental'
  if (s.includes('panamá')) return '/paquetes/panama-ciudad-compras'
  return null
}

/**
 * Opiniones de clientes (§10) en tarjetas con foto del viaje y foto de la persona.
 * Sin autoplay ni carrusel. Si no hay testimonios reales muestra los de ejemplo
 * (CONFIG.demoTestimonials) marcados como tales, o un marcador.
 */
export function Testimonials({ filter }) {
  const real = filter ? TESTIMONIOS.filter(filter) : TESTIMONIOS
  const demo = real.length === 0 && CONFIG.demoTestimonials
  const list = demo ? TESTIMONIOS_DEMO : real

  if (list.length === 0) {
    return (
      <Pending title="Testimonios escritos pendientes">
        Aquí irán comentarios reales y autorizados de clientes (viajes y visas aprobadas). Mientras no existan, este bloque se oculta en la web publicada.
      </Pending>
    )
  }

  return (
    <div className="testi3">
      <ul className="testi3__grid">
        {list.map((t) => {
          const to = serviceLink(t.service)
          const photo = t.photo ? smaller(t.photo, 700) : null
          return (
            <li key={t.name} className="tc">
              <figure className="tc__photo">
                {photo ? (
                  <SmartImage src={photo.src} alt={photo.alt} className="tc__img" loading="lazy" decoding="async" width="700" height="440" />
                ) : (
                  <span className="tc__nophoto">Foto del viaje</span>
                )}
                {demo && photo && <span className="tc__tag">Foto de ejemplo</span>}
              </figure>
              <div className="tc__body">
                <span className="tc__who">
                  {t.avatar ? (
                    <img className="tc__avatar" src={t.avatar} alt="" width="56" height="56" loading="lazy" />
                  ) : (
                    <span className="tc__avatar tc__avatar--ini" aria-hidden="true">
                      {initials(t.name)}
                    </span>
                  )}
                  <span>
                    <strong>{t.name}</strong>
                    <span>{t.city}</span>
                  </span>
                </span>
                <blockquote>
                  <Quotes size={28} className="tc__q" />
                  <p>{t.text}</p>
                </blockquote>
                {t.service &&
                  (to ? (
                    <Link to={to} className="tc__service">
                      {t.service}
                    </Link>
                  ) : (
                    <span className="tc__service">{t.service}</span>
                  ))}
              </div>
            </li>
          )
        })}
      </ul>
      <div className="testi3__notes">
        {demo && <p className="testi3__demo">Testimonios y fotos de ejemplo para la presentación. Se reemplazan por comentarios y fotos reales, autorizados por cada cliente, antes de publicar.</p>}
        <p className="fine">Cada solicitud se evalúa individualmente. Nuestra asesoría no garantiza la aprobación de una visa.</p>
      </div>
    </div>
  )
}

export function Gallery() {
  if (GALERIA.length === 0) {
    return (
      <div className="gallery gallery--pending">
        {['Viajeros en Galápagos', 'Clientes en Punta Cana', 'Visas aprobadas (sin datos)', 'Atención en oficina'].map((t) => (
          <Pending key={t} title="Foto real pendiente">
            {t}
          </Pending>
        ))}
      </div>
    )
  }
  return (
    <ul className="gallery">
      {GALERIA.map((g) => (
        <li key={g.src}>
          <img src={g.src} alt={g.alt} loading="lazy" onError={useImageFallback} />
        </li>
      ))}
    </ul>
  )
}
