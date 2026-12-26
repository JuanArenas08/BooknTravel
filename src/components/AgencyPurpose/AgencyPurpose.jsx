import SmartImage from '../ui/SmartImage.jsx'
import { IMAGES } from '../../data/images.js'
import { NOSOTROS } from '../../data/content.js'
import './AgencyPurpose.css'

export default function AgencyPurpose() {
  return (
    <section className="section agency-purpose" aria-labelledby="mv-title">
      <div className="wrap">
        <h2 id="mv-title">Misión y visión</h2>
        <div className="agency-purpose__layout">
          <figure className="agency-purpose__city">
            <SmartImage src={IMAGES.guayaquil.src} alt={IMAGES.guayaquil.alt} loading="lazy" />
            <figcaption>Guayaquil, nuestro punto de partida.</figcaption>
          </figure>
          <div className="agency-purpose__statements">
            <article><h3>Nuestra misión</h3><p>{NOSOTROS.mission}</p></article>
            <article><h3>Nuestra visión</h3><p>{NOSOTROS.vision}</p></article>
          </div>
        </div>
      </div>
    </section>
  )
}
