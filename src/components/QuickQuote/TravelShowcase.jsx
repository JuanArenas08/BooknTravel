import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import useTimedSlides from '../../hooks/useTimedSlides.js'
import { ArrowRight } from '../Icons/index.jsx'
import { PAQUETES } from '../../data/paquetes.js'
import { IMAGES, fallbackFor } from '../../data/images.js'
import PromoCountdown from '../PromoCountdown/PromoCountdown.jsx'
import QuickQuote from './QuickQuote.jsx'
import SlideControls from '../ui/SlideControls.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import './TravelShowcase.css'

const features = {
  PUJ: { name: 'Punta Cana', place: 'República Dominicana', image: IMAGES.puntaCana,
    line: 'Vuelos, traslados y tres noches en un resort todo incluido.' },
  GPS: { name: 'Galápagos', place: 'Santa Cruz, Ecuador', image: IMAGES.galapagosPlaya,
    line: 'Tortuga Bay, Las Grietas y tortugas gigantes con guía naturalista.' },
  PTY: { name: 'Panamá', place: 'Ciudad de Panamá', image: IMAGES.panama,
    line: 'Recorre la ciudad, visita el Canal y reserva un día para las compras en Colón.' },
}

const trips = [...PAQUETES].sort((a, b) => Number(b.code === 'PUJ') - Number(a.code === 'PUJ'))

export default function TravelShowcase() {
  const [journey, setJourney] = useState({ city: 'Guayaquil', date: '', people: '2' })
  const [linkFocused, setLinkFocused] = useState(false)
  const { index, setIndex, change, rotating, reduce, duration } = useTimedSlides(trips.length, linkFocused)
  const [quoteTrip, setQuoteTrip] = useState(null)
  const trip = trips[index]

  // El carrusel puede seguir avanzando sin modificar una cotización iniciada.
  const keepQuote = () => setQuoteTrip(selected => selected ?? trip)
  function selectTrip(slug) {
    const next = trips.findIndex(item => item.slug === slug)
    if (next < 0) return
    setQuoteTrip(trips[next])
    setIndex(next)
  }
  const feature = features[trip.code] ?? { name: trip.name, place: trip.place, image: trip.hero, line: trip.tagline }

  return (
    <section className="showcase" aria-label="Destinos y cotización">
      <div className="showcase__scene on-blue">
        <AnimatePresence initial={false}>
          <motion.div className="showcase__photo" key={trip.slug}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : .55, ease: 'easeInOut' }}
            style={{ backgroundImage: 'url("' + fallbackFor(feature.image.src) + '")' }}>
            <SmartImage className="smart-img--dark" src={feature.image.src} alt="" fetchPriority="high" />
          </motion.div>
        </AnimatePresence>
        <div className="wrap showcase__stage">
          <div aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
            <div className="showcase__copy" key={trip.slug}>
              <p className="showcase__place"><img src={import.meta.env.BASE_URL + 'flags/' + trip.flag + '.svg'} width="36" height="27" alt="" />{feature.place}</p>
              <h1>{feature.name}</h1>
              <p className="showcase__summary">{feature.line}</p>
              <div className="showcase__offer">
                <div><span>Desde </span><strong>${trip.price}</strong><span> por persona</span></div>
                <Link onFocus={() => setLinkFocused(true)} onBlur={() => setLinkFocused(false)} state={{ journey }} to={'/paquetes/' + trip.slug} aria-label={'Ver paquete ' + trip.name}>
                  Ver paquete <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <SlideControls index={index} count={trips.length} change={change} label="Cambiar destino destacado" item="Paquete" duration={duration} />
        </div>
      </div>
      <div className="wrap showcase__dock" id="cotizar"
        onFocusCapture={keepQuote} onPointerDownCapture={keepQuote}
        onChangeCapture={keepQuote}>
        <PromoCountdown />
        <QuickQuote journey={journey} setJourney={setJourney} trip={quoteTrip ?? trip} onTripChange={selectTrip} />
        <p>Cotiza gratis. Un asesor confirma la disponibilidad y el precio final para tus fechas.</p>
      </div>
    </section>
  )
}
