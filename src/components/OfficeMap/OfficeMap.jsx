import { useState } from 'react'
import { SITE } from '../../data/site.js'
import './OfficeMap.css'

export default function OfficeMap() {
  const [unavailable, setUnavailable] = useState(false)
  const embed = 'https://www.google.com/maps?q=-2.1897559,-79.8831502&z=17&output=embed'
  return (
    <figure className="office-location">
      <div className="office-location__map">
        <img src={import.meta.env.BASE_URL + 'photos/office-map.webp'} alt="Mapa del centro de Guayaquil junto a Víctor Manuel Rendón y Escobedo" width="900" height="580" loading="lazy" />
        <div className="office-location__pin" aria-hidden="true"><span />Book&amp;Travel</div>
        <iframe hidden={unavailable} onError={() => setUnavailable(true)} title="Ubicación de Book&Travel en Guayaquil" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <figcaption>
        <div><strong>Edificio Bolívar</strong><span>Piso 2 · Oficina 203</span></div>
        <a href={SITE.maps} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
      </figcaption>
      <a className="office-location__credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
    </figure>
  )
}
