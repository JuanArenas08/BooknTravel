import { useState } from 'react'
import { Clock, Mail, MapPin, Navigation, Phone } from '../components/Icons/index.jsx'
import Button from '../components/Button/Button.jsx'
import { PageHero, Pending } from '../components/ui/Blocks.jsx'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '../components/ui/Icons.jsx'
import { SITE, mailLink, telLink, whatsappLink } from '../data/site.js'
import HeroPhotos from '../components/HeroPhotos/HeroPhotos.jsx'
import { IMAGES } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

// Mapa con carga diferida (§11): no se conecta a Google hasta que la persona lo pide.
// Verificar que el pin coincida con el enlace oficial antes de publicar.
const MAP_EMBED =
  'https://www.google.com/maps?q=' + encodeURIComponent('Edificio Bolívar, Víctor Manuel Rendón y Escobedo, Guayaquil, Ecuador') + '&output=embed'

export default function Contacto() {
  usePageMeta({
    title: 'Contacto | Book&Travel, centro de Guayaquil',
    description: 'Visítanos en Víctor Manuel Rendón y Escobedo, Edificio Bolívar, piso 2, oficina 203, Guayaquil. WhatsApp 095 883 1667.',
  })
  const [showMap, setShowMap] = useState(false)
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contacto' }]}
        aside={<HeroPhotos main={IMAGES.peopleAsesora} side={IMAGES.peopleSelfie} chip="Te respondemos por WhatsApp en horario de oficina" />}
        title="¡Estamos para ayudarte!"
        lead="¿Estás planificando tu próximo viaje o necesitas asesoría para solicitar tu visa? Contáctanos o visítanos en nuestra oficina. Estaremos encantados de atenderte."
      >
        <Button href={whatsappLink()} variant="primary" icon={<WhatsAppIcon />}>
          Escríbenos por WhatsApp
        </Button>
        <Button href={telLink} variant="ghost-light" icon={<Phone />}>
          Llámanos
        </Button>
      </PageHero>

      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-list">
            <div className="contact-item">
              <MapPin size={24} aria-hidden="true" />
              <div>
                <h2>Dirección</h2>
                <p>{SITE.address}</p>
                <p>{SITE.city}</p>
                <p className="fine">Referencia: {SITE.reference}</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={24} aria-hidden="true" />
              <div>
                <h2>WhatsApp y llamadas</h2>
                <p>
                  <a href={telLink}>{SITE.phoneDisplay}</a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={24} aria-hidden="true" />
              <div>
                <h2>Correo</h2>
                <p>
                  <a href={mailLink}>{SITE.email}</a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Clock size={24} aria-hidden="true" />
              <div>
                <h2>Horarios</h2>
                <dl className="hours">
                  {SITE.hours.map((h) => (
                    <div key={h.days}>
                      <dt>{h.days}</dt>
                      <dd className="tabular">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="contact-social">
              <h2>Síguenos en @bookandtravel.ec</h2>
              <div>
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> Instagram
                </a>
                <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> Facebook
                </a>
                <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer">
                  <TikTokIcon /> TikTok
                </a>
              </div>
            </div>
          </div>

          <div className="contact-map">
            <div className="map-box">
              {showMap ? (
                <iframe title="Mapa de la oficina de Book&Travel" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="map-box__cover">
                  <MapPin size={40} aria-hidden="true" />
                  <p>Edificio Bolívar, piso 2, oficina 203</p>
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => setShowMap(true)}>
                    Mostrar mapa
                  </button>
                  <p className="fine">El mapa se carga desde Google Maps.</p>
                </div>
              )}
            </div>
            <Button href={SITE.maps} variant="primary" icon={<Navigation />} className="btn--block">
              Cómo llegar
            </Button>
            <Pending title="Foto de la fachada pendiente" style={{ minHeight: 200 }}>
              Fachada del Edificio Bolívar, junto al local esquinero Singer.
            </Pending>
          </div>
        </div>
      </section>
    </>
  )
}
