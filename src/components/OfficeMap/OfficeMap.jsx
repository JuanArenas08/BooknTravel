import { useState } from 'react'
import { SITE } from '../../data/site.js'
import './OfficeMap.css'

export default function OfficeMap() {
  const [interactive, setInteractive] = useState(false)
  const embed = 'https://www.google.com/maps?q=-2.1897559,-79.8831502&z=17&output=embed'
  return (
    <figure className="office-location">
      <div className="office-location__map">
        <img src={import.meta.env.BASE_URL + 'photos/office-map.webp'} alt="Mapa del centro de Guayaquil junto a Víctor Manuel Rendón y Escobedo" width="900" height="580" loading="lazy" />
        {!interactive ? (
          <>
            <div className="office-location__pin" aria-hidden="true"><span />Book&amp;Travel</div>
            <button type="button" className="office-location__activate" onClick={() => setInteractive(true)}>Explorar mapa</button>
          </>
        ) : <iframe title="Ubicación de Book&Travel en Guayaquil" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
        <a className="office-location__credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
      </div>
      <figcaption>
        <div><strong>Estamos en el centro.</strong><span>Edificio Bolívar · Piso 2 · Oficina 203</span></div>
        <a href={SITE.maps} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
      </figcaption>
    </figure>
  )
}
