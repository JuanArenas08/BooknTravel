import SmartImage from '../ui/SmartImage.jsx'
import { smaller } from '../../data/images.js'
import './HeroPhotos.css'

/**
 * Collage de dos fotos reales de viajeros para el lado derecho de un encabezado.
 * main: foto grande; side: foto pequeña superpuesta; chip: texto corto opcional.
 */
export default function HeroPhotos({ main, side, chip }) {
  return (
    <div className="hp2">
      <SmartImage src={smaller(main, 900).src} alt={main.alt} className="hp2__main" fetchpriority="high" />
      {side && <SmartImage src={smaller(side, 600).src} alt={side.alt} className="hp2__side" loading="lazy" />}
      {chip && <span className="hp2__chip">{chip}</span>}
    </div>
  )
}
