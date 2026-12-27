import { useState } from 'react'
import AccordionGallery from '../reactbits/AccordionGallery/AccordionGallery.jsx'
import Button from '../Button/Button.jsx'
import { PAQUETES } from '../../data/paquetes.js'
import './DestinationAccordion.css'

const items = PAQUETES.map(p => ({
  image: p.hero.src, alt: p.hero.alt,
  label: p.name, short: ({ GPS: 'Galápagos', PTY: 'Panamá', PUJ: 'Punta Cana' })[p.code] || p.name,
  kicker: p.duration, caption: p.tagline, price: <span className="destination-price"><span>Desde <strong>${p.price}</strong></span><small>por persona</small></span>,
  ariaLabel: p.name + ', ' + p.duration + ', desde ' + p.price + ' dólares por persona',
}))

export default function DestinationAccordion() {
  const [active, setActive] = useState(0)
  const trip = PAQUETES[active]
  return (
    <div className="destination-accordion">
      <AccordionGallery items={items} defaultIndex={0} onActiveChange={setActive}
        height={460} gap={16} radius={24} expandRatio={.5}
        tilt={0} parallax={0} grayscale={false} trigger="hover"
        overlayColor="#14263b" ariaLabel="Selecciona el destino de tu próximo viaje" />
      <div className="destination-accordion__footer">
        <p aria-live="polite"><strong>{trip.place}</strong><span>Tarifa referencial sujeta a fechas y disponibilidad.</span></p>
        <Button to={'/paquetes/' + trip.slug}>Ver paquete y cotizar<span className="sr-only"> {trip.name}</span></Button>
      </div>
    </div>
  )
}
