import { useState } from 'react'
import AccordionGallery from '../reactbits/AccordionGallery/AccordionGallery.jsx'
import Button from '../Button/Button.jsx'
import { IMAGES } from '../../data/images.js'
import { PAQUETES } from '../../data/paquetes.js'
import './DestinationAccordion.css'

const covers = { GPS: IMAGES.actBahia, PTY: IMAGES.panamaPuerto, PUJ: IMAGES.puntaCana3 }
const stops = { PTY: 1, PUJ: 2 }
const items = PAQUETES.map(p => {
  const stop = p.code === 'GPS'
    ? { img: p.extras[0].img, title: p.extras[0].name, text: 'Snorkel y lobos marinos. Excursión con costo adicional.' }
    : p.moments?.[stops[p.code] ?? 0] ?? { title: p.name, text: p.tagline }
  const photo = covers[p.code] ?? stop.img ?? p.hero
  return {
    image: photo.src, alt: photo.alt,
    label: stop.title,
    short: ({ GPS: 'Galápagos', PTY: 'Panamá', PUJ: 'Punta Cana' })[p.code] || p.name,
    kicker: p.place, caption: stop.text,
    price: <span className="destination-price"><span>Paquete desde <strong>${p.price}</strong></span><small>por persona</small></span>,
    ariaLabel: stop.title + '. ' + stop.text + ' ' + p.name + ', ' + p.duration + ', desde ' + p.price + ' dólares por persona',
  }
})

export default function DestinationAccordion() {
  const [active, setActive] = useState(0)
  const trip = PAQUETES[active]
  return (
    <div className="destination-accordion">
      <AccordionGallery items={items} defaultIndex={0} onActiveChange={setActive}
        height={460} gap={16} radius={24} expandRatio={.5}
        tilt={0} parallax={0} grayscale={false} trigger="hover"
        overlayColor="#003c6a" ariaLabel="Selecciona el destino de tu próximo viaje" />
      <div className="destination-accordion__footer">
        <p aria-live="polite"><strong>{trip.name} · {trip.duration}</strong><span>Tarifa referencial sujeta a fechas y disponibilidad.</span></p>
        <Button to={'/paquetes/' + trip.slug}>Ver paquete y cotizar<span className="sr-only"> {trip.name}</span></Button>
      </div>
    </div>
  )
}
