import { Link } from 'react-router-dom'
import SmartImage from '../ui/SmartImage.jsx'
import { ArrowRight } from '../Icons/index.jsx'
import { IMAGES, smaller } from '../../data/images.js'
import './PeopleMosaic.css'

// Fotos reales de viajeros (Unsplash). Cada foto lleva al viaje que representa.
const TILES = [
  { img: IMAGES.peopleCabalgata, to: '/paquetes/punta-cana', label: 'Playas del Caribe', size: 'big' },
  { img: IMAGES.paris, to: '/seguros', label: 'Seguro Schengen' },
  { img: IMAGES.sanBlas, to: '/paquetes/panama-ciudad-compras#ext', label: 'San Blas, Panamá' },
  { img: IMAGES.peopleAeropuerto, to: '/visas', label: 'Requisitos para tu visa', size: 'wide' },
]

export default function PeopleMosaic() {
  return (
    <ul className="pm">
      {TILES.map((t) => {
        const img = smaller(t.img, t.size === 'big' ? 1000 : 700)
        return (
          <li key={t.label} className={`pm__tile ${t.size ? `pm__tile--${t.size}` : ''}`}>
            <Link to={t.to}>
              <SmartImage src={img.src} alt={img.alt} className="pm__img" loading="lazy" />
              <span className="pm__label">
                {t.label} <ArrowRight size={16} />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
