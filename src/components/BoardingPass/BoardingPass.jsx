import { Link } from 'react-router-dom'
import { ArrowRight, Check, Plane } from '../Icons/index.jsx'
import { smaller, useImageFallback } from '../../data/images.js'
import './BoardingPass.css'

/**
 * Pase de abordar: tarjeta firma de la marca para cada paquete.
 * Cuerpo (ruta, nombre, duración) + talón perforado con el precio y la acción.
 * variant="compact" se usa superpuesto en el hero.
 */
export default function BoardingPass({ paquete, variant = 'card', headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const img = smaller(paquete.hero, 900)
  return (
    <article className={`pass pass--${variant}`}>
      {variant === 'card' && (
        <div className="pass__photo">
          <img src={img.src} alt={img.alt} loading="lazy" width="900" height="600" onError={useImageFallback} />
          {paquete.people && (
            <img className="pass__people" src={smaller(paquete.people, 300).src} alt={paquete.people.alt} loading="lazy" width="300" height="300" onError={useImageFallback} />
          )}
        </div>
      )}
      <div className="pass__body">
        <div className="pass__route" aria-label={`Salida desde Guayaquil o Quito hacia ${paquete.place}`}>
          <div>
            <span className="pass__code">GYE</span>
            <span className="pass__or">/ UIO</span>
          </div>
          <span className="pass__line" aria-hidden="true">
            <Plane size={18} />
          </span>
          <div className="pass__to">
            <span className="pass__code">{paquete.code}</span>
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
