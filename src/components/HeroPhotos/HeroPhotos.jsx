import SmartImage from '../ui/SmartImage.jsx'
import { smaller } from '../../data/images.js'
import './HeroPhotos.css'

/**
 * Una foto de contexto para el lado derecho del encabezado; el texto queda fuera.
 */
export default function HeroPhotos({ main, chip }) {
  return (
    <div className="hp2">
      <SmartImage src={smaller(main, 900).src} alt={main.alt} className="hp2__main" fetchpriority="high" />
      {chip && <span className="hp2__chip">{chip}</span>}
    </div>
  )
}
