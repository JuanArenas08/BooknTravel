import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowsClockwise } from '../Icons/index.jsx'
import TiltedCard from '../reactbits/TiltedCard/TiltedCard.jsx'
import Flag from '../Art/Flags.jsx'
import { EMBLEMS } from './Emblems.jsx'
import { useImageFallback } from '../../data/images.js'
import './VisaPicker.css'

/**
 * Selector de servicios de visa como tarjetas que giran (React Bits TiltedCard).
 * Frente: emblema y nombre. Reverso: bandera, foto del destino, tarifa y enlace al detalle.
 * items: [{ slug, name, to, flag?, image?, general, student, place? }]
 */
export default function VisaPicker({ items }) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(null)

  return (
    <ul className="vp">
      {items.map((v, i) => {
        const Emblem = EMBLEMS[v.slug]
        const flipped = open === v.slug
        return (
          <motion.li
            key={v.slug}
            className={flipped ? 'is-open' : undefined}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltedCard
              containerWidth="100%"
              containerHeight="320px"
              imageWidth="100%"
              imageHeight="320px"
              radius={28}
              rotateAmplitude={9}
              scaleOnHover={1.03}
              glare={0.25}
              shadow={0.35}
              showTooltip={false}
              gyroscope={false}
              intro={false}
              captionText={`${v.name}: ${flipped ? 'ocultar detalles' : 'ver bandera y tarifa'}`}
              flipped={flipped}
              onFlip={(next) => setOpen(next ? v.slug : null)}
              className="vp__tilt"
              backContent={
                <div className="vp__back">
                  {v.image && <img src={v.image.src} alt="" className="vp__photo" draggable={false} onError={useImageFallback} />}
                  <span className="vp__shade" aria-hidden="true" />
                  <div className="vp__back-top">
                    {v.flag && <Flag code={v.flag} width={64} wave className="vp__flag" />}
                    {v.place && <span className="vp__place">{v.place}</span>}
                  </div>
                  <div className="vp__back-body">
                    <strong className="vp__back-name">{v.name}</strong>
                    <span className="vp__fees">
                      <span>
                        <b className="tabular">${v.general}</b> general
                      </span>
                      <span className="vp__stu">
                        <b className="tabular">${v.student}</b> estudiante
                      </span>
                    </span>
                    {/* Hueco visual: el enlace real va fuera de la tarjeta (un botón no puede contener enlaces) */}
                    <span className="vp__go-link vp__go-ghost" aria-hidden="true">
                      Ver asesoría
                    </span>
                  </div>
                </div>
              }
            >
              <div className="vp__front">
                <span className="vp__emblem">{Emblem && <Emblem width="72" height="72" />}</span>
                <span className="vp__name">{v.name}</span>
                <span className="vp__hint">
                  <ArrowsClockwise size={16} weight="bold" aria-hidden="true" /> Ver más
                </span>
              </div>
            </TiltedCard>
            <Link to={v.to} className="vp__go-link vp__go-real" tabIndex={flipped ? 0 : -1} aria-hidden={flipped ? undefined : true}>
              Ver asesoría<span className="sr-only"> de {v.name}</span> <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </Link>
          </motion.li>
        )
      })}
    </ul>
  )
}
