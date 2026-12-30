import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from '../Icons/index.jsx'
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
  const [index, setIndex] = useState(0)
  const [journey, setJourney] = useState({ city: 'Guayaquil', date: '', people: '2' })
  const trip = trips[index]
  const feature = features[trip.code] ?? { name: trip.name, place: trip.place, image: trip.hero, line: trip.tagline }
  const change = step => setIndex(i => (i + step + trips.length) % trips.length)

  return (
    <section className="showcase" aria-label="Destinos y cotización">
      <div className="showcase__scene on-blue">
        <div className="showcase__photo" key={trip.slug}
          style={{ backgroundImage: 'url("' + fallbackFor(feature.image.src) + '")' }}>
          <SmartImage className="smart-img--dark" src={feature.image.src} alt="" fetchPriority="high" />
        </div>
        <div className="wrap showcase__stage">
          <div aria-live="polite" aria-atomic="true">
            <div className="showcase__copy" key={trip.slug}>
              <p className="showcase__place"><MapPin size={20} aria-hidden="true" />{feature.place}</p>
              <h1>{feature.name}</h1>
              <p className="showcase__summary">{feature.line}</p>
              <div className="showcase__offer">
                <div><span>Desde </span><strong>${trip.price}</strong><span> por persona</span></div>
                <Link state={{ journey }} to={'/paquetes/' + trip.slug} aria-label={'Ver paquete ' + trip.name}>
                  Ver paquete <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <SlideControls index={index} count={trips.length} change={change} label="Cambiar destino destacado" item="Paquete" />
        </div>
      </div>
      <div className="wrap showcase__dock" id="cotizar">
        <PromoCountdown />
        <QuickQuote journey={journey} setJourney={setJourney} trip={trip} onTripChange={slug => setIndex(trips.findIndex(t => t.slug === slug))} />
        <p>Cotiza gratis. Un asesor confirma la disponibilidad y el precio final para tus fechas.</p>
      </div>
    </section>
  )
}
