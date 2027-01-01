import { useState } from 'react'
import AccordionGallery from '../reactbits/AccordionGallery/AccordionGallery.jsx'
import Button from '../Button/Button.jsx'
import { Check, MapPin, Moon, Sun } from '../Icons/index.jsx'
import { IMAGES } from '../../data/images.js'
import { PAQUETES } from '../../data/paquetes.js'
import { splitTripDuration } from '../../lib/trip-duration.js'
import './DestinationAccordion.css'

// Una experiencia por destino. `note` aclara siempre qué cubre el paquete y qué se paga aparte.
const EXPERIENCES = {
  GPS: {
    photo: IMAGES.actBahia,
    short: 'Galápagos',
    title: 'Nada entre lobos marinos',
    text: 'En el Tour de Bahía navegas, haces snorkel y conoces la Playa de los Perros y el Canal del Amor.',
    note: 'Excursión opcional, se paga aparte',
    includes: ['Vuelos', 'Hotel', 'Traslados', 'Comidas completas', 'Guía naturalista'],
  },
  PTY: {
    photo: IMAGES.panamaPuerto,
    short: 'Panamá',
    title: 'Visita el Canal de Panamá',
    text: 'Conoce el paso que une el Atlántico con el Pacífico y recorre la ciudad en un tour panorámico.',
    note: 'Visita incluida, la entrada se paga aparte',
    includes: ['Vuelos', 'Hotel', 'Traslados', 'Desayunos', 'Tour panorámico'],
  },
  PUJ: {
    photo: IMAGES.puntaCana3,
    short: 'Punta Cana',
    title: 'Descansa frente al Caribe',
    text: 'Playa, piscinas y comidas en tu resort. Si quieres salir, suma Isla Saona, Isla Catalina o buggies.',
    note: 'Resort todo incluido, excursiones aparte',
    includes: ['Vuelos', 'Resort', 'Traslados', 'Comidas y bebidas', 'Piscinas'],
  },
}

const items = PAQUETES.map(p => {
  const e = EXPERIENCES[p.code] ?? { photo: p.hero, short: p.name, title: p.name, text: p.tagline }
  return {
    image: e.photo.src, alt: e.photo.alt,
    label: e.title, short: e.short, caption: e.text, note: e.note,
    ariaLabel: [e.short, e.title, e.text, e.note].filter(Boolean).join('. '),
  }
})

/** Pase del paquete elegido: duración, lugar e incluidos a la izquierda; precio y acción en el talón. */
function TripPass({ trip }) {
  const stay = splitTripDuration(trip.duration)
  const includes = EXPERIENCES[trip.code]?.includes ?? trip.highlights
  return (
    <div className="trip-pass">
      <div className="trip-pass__info" aria-live="polite">
        <h3 className="trip-pass__name">{trip.name}</h3>
        <ul className="trip-pass__facts">
          {stay ? (
            <>
              <li><Sun size={22} />{stay.days}</li>
              <li><Moon size={22} />{stay.nights}</li>
            </>
          ) : <li><Sun size={22} />{trip.duration}</li>}
          <li><MapPin size={22} />{trip.place}</li>
        </ul>
        <div className="trip-pass__includes">
          <span>Incluye</span>
          <ul>
            {includes.map(h => <li key={h}><Check size={16} weight="bold" />{h}</li>)}
          </ul>
        </div>
      </div>
      <div className="trip-pass__stub">
        <p className="trip-pass__price">
          <span>Desde</span> <strong>${trip.price}</strong> <span>por persona</span>
        </p>
        <Button to={'/paquetes/' + trip.slug}>Ver paquete y cotizar<span className="sr-only"> {trip.name}</span></Button>
      </div>
    </div>
  )
}

export default function DestinationAccordion() {
  const [active, setActive] = useState(0)
  return (
    <div className="destination-accordion">
      <AccordionGallery items={items} defaultIndex={0} onActiveChange={setActive}
        height={460} gap={16} radius={24} expandRatio={.5}
        tilt={0} parallax={0} grayscale={false} trigger="hover"
        overlayColor="#003c6a" ariaLabel="Selecciona el destino de tu próximo viaje" />
      <TripPass trip={PAQUETES[active]} />
      <p className="destination-accordion__terms">Tarifa referencial, sujeta a fechas y disponibilidad.</p>
    </div>
  )
}
