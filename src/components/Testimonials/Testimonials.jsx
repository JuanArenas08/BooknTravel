import { Quotes, HandSwipeRight } from '@phosphor-icons/react'
import Stack from '../reactbits/Stack/Stack.jsx'
import { Pending } from '../ui/Blocks.jsx'
import { GALERIA, TESTIMONIOS, TESTIMONIOS_DEMO } from '../../data/content.js'
import { CONFIG } from '../../data/site.js'
import './Testimonials.css'

const TONES = ['light', 'navy', 'gold', 'light']
const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

/**
 * Testimonios escritos (§10) en una pila de tarjetas que se arrastra o se toca.
 * Sin autoplay. Si no hay testimonios reales, muestra los de ejemplo
 * (CONFIG.demoTestimonials) con aviso visible, o un marcador.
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

  const cards = list.map((t, i) => (
    <article key={t.name} className={`tcard tcard--${TONES[i % TONES.length]}`}>
      <Quotes size={40} weight="fill" className="tcard__q" aria-hidden="true" />
      <blockquote>
        <p>{t.text}</p>
      </blockquote>
      <footer>
        {t.photo ? <img src={t.photo} alt="" width="48" height="48" /> : <span className="tcard__avatar" aria-hidden="true">{initials(t.name)}</span>}
        <span>
          <strong>{t.name}</strong>
          <span>{[t.city, t.service].filter(Boolean).join(' · ')}</span>
        </span>
      </footer>
    </article>
  ))

  return (
    <div className="testi2">
      <div className="testi2__copy">
        <p className="lead">Viajeros y solicitantes que confiaron en nosotros.</p>
        <p className="testi2__hint">
          <HandSwipeRight size={26} weight="duotone" aria-hidden="true" />
          Arrastra la tarjeta o tócala para leer la siguiente.
        </p>
        <ul className="testi2__people" aria-label="Personas en esta sección">
          {list.map((t) => (
            <li key={t.name} title={t.name}>
              {initials(t.name)}
            </li>
          ))}
        </ul>
        {demo && <p className="testi2__demo">Testimonios de ejemplo para la presentación. Se reemplazan por comentarios reales y autorizados antes de publicar.</p>}
        <p className="fine">Cada solicitud se evalúa individualmente. Nuestra asesoría no garantiza la aprobación de una visa.</p>
      </div>
      <div className="testi2__stack">
        <Stack cards={cards} layout="fan" visible={4} spread={0.6} radius={26} sendToBackOnClick tilt={18} ariaLabel="Testimonios: usa Enter o la flecha derecha para ver el siguiente" />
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
          <img src={g.src} alt={g.alt} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}
