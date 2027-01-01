import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { AirplaneTilt, ArrowRight, CaretLeft, CaretRight, Moon, Sun } from '../Icons/index.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { splitTripDuration } from '../../lib/trip-duration.js'
import { IMAGES, smaller } from '../../data/images.js'
import './DestinationCards.css'

const covers = { GPS: IMAGES.galapagosTortuga, PTY: IMAGES.cascoViejo, PUJ: IMAGES.puntaCana2 }

/** «4 días / 3 noches» en una línea; si el texto no trae ese formato, se muestra tal cual. */
function TripDuration({ duration }) {
  const trip = splitTripDuration(duration)
  if (!trip) return duration
  return (
    <span className="dc__duration">
      <span className="dc__duration-part"><Sun size={18} />{trip.days}</span>
      <span className="dc__duration-slash">/</span>
      <span className="dc__duration-part"><Moon size={18} />{trip.nights}</span>
    </span>
  )
}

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
                <TripDuration duration={p.duration} />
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
