import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { AirplaneTilt, ArrowRight, CaretLeft, CaretRight } from '../Icons/index.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { splitTripDuration } from '../../lib/trip-duration.js'
import { IMAGES, smaller } from '../../data/images.js'
import './DestinationCards.css'

const covers = { GPS: IMAGES.galapagosTortuga, PTY: IMAGES.cascoViejo, PUJ: IMAGES.puntaCana2 }

/**
 * Tarjetas de destino de gran formato: foto vertical y talón de pase de abordar.
 * En celular se convierten en carrusel deslizable (manual, con botones).
 */
export default function DestinationCards({ paquetes }) {
  const track = useRef(null)
  const reduce = useReducedMotion()
  const scroll = (d) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })

  return (
    <div className="dc">
      <ul className="dc__track" ref={track}>
        {paquetes.map((p, i) => (
          <motion.li
            key={p.slug}
            className="dc__item"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to={`/paquetes/${p.slug}`} className="dc__card" aria-label={`${p.name}, ${p.duration}, desde ${p.price} dólares por persona`}>
              <SmartImage src={smaller(covers[p.code] ?? p.hero, 1000).src} alt="" className="dc__photo" loading="lazy" />
              <span className="dc__chip">
                {splitTripDuration(p.duration) ? <span className="dc__duration" aria-hidden="true">
                  <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>{splitTripDuration(p.duration).days}</span>
                  <span><svg viewBox="0 0 24 24"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z"/></svg>{splitTripDuration(p.duration).nights}</span>
                </span> : p.duration}
              </span>
              <span className="dc__stub">
                <span className="dc__route" aria-hidden="true">
                  GYE / UIO <AirplaneTilt size={16} weight="fill" /> {p.code}
                </span>
                <span className="dc__name">{p.name}</span>
                <span className="dc__tag">{p.highlights.join(' · ')}</span>
                <span className="dc__foot">
                  <span className="dc__price">
                    <small>desde</small>
                    <strong className="tabular">${p.price}</strong>
                    <small>por persona</small>
                  </span>
                  <span className="dc__go" aria-hidden="true">
                    <ArrowRight size={22} weight="bold" />
                  </span>
                </span>
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
      <div className="dc__nav">
        <button type="button" onClick={() => scroll(-1)} aria-label="Destino anterior">
          <CaretLeft size={22} weight="bold" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Destino siguiente">
          <CaretRight size={22} weight="bold" />
        </button>
      </div>
    </div>
  )
}
