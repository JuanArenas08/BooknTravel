import { Link } from 'react-router-dom'
import { ArrowRight, Check, Plane } from '../Icons/index.jsx'
import useTimedSlides from '../../hooks/useTimedSlides.js'
import SmartImage from '../ui/SmartImage.jsx'
import CountryFlag from '../ui/CountryFlag.jsx'
import './BoardingPass.css'

/**
 * Pase de abordar: tarjeta firma de la marca para cada paquete.
 * Cuerpo (ruta, nombre, duración) + talón perforado con el precio y la acción.
 * variant="compact" se usa superpuesto en el hero.
 */
export default function BoardingPass({ paquete, variant = 'card', headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const { index } = useTimedSlides(paquete.catalog.length, variant !== 'card')
  return (
    <article className={`pass pass--${variant}`}>
      {variant === 'card' && (
        <div className="pass__photo">
          {paquete.catalog.map((photo, i) => (
            <SmartImage key={photo.src} src={photo.src} alt={photo.alt}
              className={i === index ? 'is-current' : ''} aria-hidden={i !== index}
              loading="lazy" fetchPriority={i === 0 ? 'auto' : 'low'} />
          ))}
        </div>
      )}
      <div className="pass__body">
        <div className="pass__route" aria-label={`Salida desde Guayaquil o Quito hacia ${paquete.place}`}>
          <div>
            <span className="pass__code"><CountryFlag code="ec" width={28} />GYE</span>
            <span className="pass__or">/ UIO</span>
          </div>
          <span className="pass__line" aria-hidden="true">
            <Plane size={18} />
          </span>
          <div className="pass__to">
            <span className="pass__code">{paquete.code}<CountryFlag code={paquete.flag} width={28} /></span>
            <span className="pass__or">{paquete.airport}</span>
          </div>
        </div>
        <H className="pass__name">{paquete.name}</H>
        {variant === 'card' && paquete.highlights && (
          <ul className="pass__hl" aria-label="Incluye">
            {paquete.highlights.map((h) => (
              <li key={h}>
                <Check size={14} /> {h}
              </li>
            ))}
          </ul>
        )}
        <dl className="pass__meta">
          <div>
            <dt>Duración</dt>
            <dd>{paquete.duration}</dd>
          </div>
          <div>
            <dt>Salidas</dt>
            <dd>Guayaquil o Quito</dd>
          </div>
        </dl>
      </div>
      <div className="pass__stub">
        <p className="pass__price">
          <span className="pass__from">desde</span>
          <span className="pass__amount tabular">${paquete.price}</span>
          <span className="pass__per">por persona</span>
        </p>
        <Link to={`/paquetes/${paquete.slug}`} className="pass__cta">
          Ver paquete <ArrowRight size={18} aria-hidden="true" />
          <span className="sr-only"> {paquete.name}</span>
        </Link>
      </div>
    </article>
  )
}
