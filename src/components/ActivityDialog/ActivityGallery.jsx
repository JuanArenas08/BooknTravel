import { useRef, useState } from 'react'
import { smaller } from '../../data/images.js'
import { CaretLeft, CaretRight } from '../Icons/index.jsx'
import CommonsCredit from '../ui/CommonsCredit.jsx'
import SmartImage from '../ui/SmartImage.jsx'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fotos de la actividad: se deslizan con el dedo o con las flechas. El `alt` de cada una es su pie de foto.
 */
export default function ActivityGallery({ photos, title }) {
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const count = photos.length
  const go = (step) => {
    const el = track.current
    const next = (index + step + count) % count
    el.scrollTo({ left: next * el.clientWidth, behavior: calm() ? 'auto' : 'smooth' })
  }

  return (
    <div className="activity-gallery" role="group" aria-label={`Fotos de ${title}`}>
      <ul className="activity-gallery__track" ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <figure>
              <SmartImage src={smaller(photo, 1100).src} alt="" loading={i ? 'lazy' : undefined} />
              <figcaption>
                {photo.alt}{photo.stock && ' (foto referencial)'}{photo.commons && <small><CommonsCredit photo={photo} /></small>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {count > 1 && (
        <div className="activity-gallery__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior"><CaretLeft size={20} aria-hidden="true" /></button>
          <span role="status"><span className="sr-only">Foto </span>{index + 1}<span aria-hidden="true"> / </span><span className="sr-only"> de </span>{count}</span>
          <button type="button" onClick={() => go(1)} aria-label="Foto siguiente"><CaretRight size={20} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}
