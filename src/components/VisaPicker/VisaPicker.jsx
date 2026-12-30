import { useState } from 'react'
import { ArrowRight } from '../Icons/index.jsx'
import { Link } from 'react-router-dom'
import TiltedCard from '../reactbits/TiltedCard/TiltedCard.jsx'
import Flag, { VISA_FLAG } from '../Art/Flags.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import './VisaPicker.css'

const PLACES = { americana: 'Estados Unidos', esta: 'Estados Unidos', schengen: 'Espacio Schengen', alemania: 'Alemania' }

export default function VisaPicker({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <ul className="vp visa-offerings">
      {items.map(v => {
        const flipped = open === v.slug
        return (
          <li key={v.slug} className={'visa-offering visa-choice' + (flipped ? ' is-open' : '')}>
            <TiltedCard
              containerWidth="100%" containerHeight="auto" imageWidth="100%" imageHeight="auto"
              radius={0} rotateAmplitude={0} scaleOnHover={1} glare={0} shadow={0}
              showTooltip={false} gyroscope={false} intro={false}
              flipped={flipped} onFlip={next => setOpen(next ? v.slug : null)}
              captionText={`${v.name}. General ${v.general} dólares. Estudiantes ${v.student} dólares. ${flipped ? 'Volver a la foto' : 'Ver bandera'}.`}
              backContent={
                <div className="visa-choice__back">
                  <Flag code={VISA_FLAG[v.slug]} width={220} title={v.slug === 'schengen' ? 'Bandera de la Unión Europea' : 'Bandera de ' + PLACES[v.slug]} />
                  <h3>{PLACES[v.slug]}</h3>
                  <p>{v.name}</p>
                  <span>Haz clic para volver a la foto</span>
                </div>
              }
            >
              <div className="visa-choice__front">
                <SmartImage src={v.image.src} alt={v.image.alt} className="visa-offering__photo" loading="lazy" />
                <div className="visa-offering__body">
                  <h3>{v.name}</h3><p>{v.short}</p>
                </div>
              </div>
            </TiltedCard>
            <div className="visa-choice__offer">
              <dl className="visa-offering__fees">
                <div><dt>General</dt><dd>${v.general}</dd></div>
                <div><dt>Estudiantes</dt><dd>${v.student}</dd></div>
              </dl>
              <p>Por solicitante. Tasas externas aparte.</p>
              <Link to={'/visas/' + v.slug} className="visa-choice__link">
                Ver asesoría<span className="sr-only"> de {v.name}</span>
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
