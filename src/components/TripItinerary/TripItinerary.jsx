import ItineraryScene from '../Art/ItineraryScene.jsx'
import { ForkKnife } from '../Icons/index.jsx'
import Highlight from '../ui/Highlight.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import './TripItinerary.css'

/** Itinerario como ruta: cada día es una parada y la línea avanza con el desplazamiento. */
export default function TripItinerary({ trip }) {
  return (
    <section className="section itinerary-section" aria-labelledby="itin-title">
      <div className="wrap itinerary-section__layout">
        <div className="itinerary-section__intro">
          <p className="itinerary-section__label">{trip.place} · {trip.duration}</p>
          <h2 id="itin-title">Un viaje,<br /><Highlight>día a día.</Highlight></h2>
          <p className="itinerary-section__note">Itinerario base. {trip.itineraryNote}</p>
          <SmartImage src={trip.itineraryPhoto.src} alt="" className="itinerary-section__photo" loading="lazy" />
        </div>
        <ol className="itinerary">
          {trip.itinerary.map(({ day, title, text, meals, scene }) => (
            <li key={day}>
              <ItineraryScene name={scene} />
              <div className="itinerary__stop">
                <h3><span className="itinerary__day">{day}<span className="sr-only">: </span></span>{title}</h3>
                {text && <p>{text}</p>}
                {meals && <p className="itinerary__meals"><ForkKnife size={20} />{meals}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
