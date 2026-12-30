import { lazy } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from '../components/Icons/index.jsx'
import { ShieldCheck, Island, Buildings, Umbrella, FlagBanner, Desktop, Star, Bank, Van } from '../components/Icons/index.jsx'
import TravelShowcase from '../components/QuickQuote/TravelShowcase.jsx'
import StarBorder from '../components/reactbits/StarBorder/StarBorder.jsx'
import ServicesBento from '../components/ServicesBento/ServicesBento.jsx'
import DestinationCards from '../components/DestinationCards/DestinationCards.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import PeopleMosaic from '../components/PeopleMosaic/PeopleMosaic.jsx'
import { Testimonials } from '../components/Testimonials/Testimonials.jsx'
import { TESTIMONIOS } from '../data/content.js'
import { PAQUETES } from '../data/paquetes.js'
import { HOME_FAQ } from '../data/content.js'
import { whatsappLink } from '../data/site.js'
import { IMAGES, smaller } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Defer from '../components/ui/Defer.jsx'

// La galería se carga al acercarse a la sección de destinos.
import LogoLoop from '../components/reactbits/LogoLoop/LogoLoop.jsx'
const DestinationAccordion = lazy(() => import('../components/DestinationAccordion/DestinationAccordion.jsx'))
import './Home.css'

// Inicio: bloques con formato propio (documento maestro §4).
const LOOP_ITEMS = [
  { icon: Island, title: 'Galápagos', label: 'Galápagos', to: '/paquetes/galapagos-elemental' },
  { icon: Buildings, title: 'Panamá', label: 'Panamá', to: '/paquetes/panama-ciudad-compras' },
  { icon: Umbrella, title: 'Punta Cana', label: 'Punta Cana', to: '/paquetes/punta-cana' },
  { icon: FlagBanner, title: 'Visa americana', label: 'Visa americana', to: '/visas/americana' },
  { icon: Desktop, title: 'ESTA', label: 'ESTA', to: '/visas/esta' },
  { icon: Star, title: 'Visa Schengen', label: 'Visa Schengen', to: '/visas/schengen' },
  { icon: Bank, title: 'Visa Alemania', label: 'Visa Alemania', to: '/visas/alemania' },
  { icon: ShieldCheck, title: 'Seguro Schengen', label: 'Seguro Schengen', to: '/seguros' },
  { icon: Van, title: 'Traslado al aeropuerto', label: 'Traslado al aeropuerto', to: '/#traslado' },
]
export default function Home() {
  usePageMeta({
    title: 'Book&Travel | Agencia de viajes en Guayaquil: visas, paquetes y seguros',
    description: 'Cotiza paquetes a Galápagos, Panamá y Punta Cana, asesoría de visas y seguros de viaje. Oficina en el centro de Guayaquil. Reserva, viaja, vive.',
  })


  return (
    <>
      <TravelShowcase />

      {/* Accesos rápidos a destinos y servicios */}
      <section className="loop-band" aria-label="Destinos y servicios que gestionamos">
        <div className="sr-only">
          <h2>Explora nuestros destinos y servicios</h2>
        </div>
        <LogoLoop
          logos={LOOP_ITEMS}
          speed={80}
          gap={20}
          logoHeight={56}
          pauseOnHover
          fadeOut
          ariaLabel="Destinos y servicios"
          renderItem={(item, key, isPrimary) => (
            <Link to={item.to} className="loop-chip" tabIndex={isPrimary ? undefined : -1}>
              <item.icon size={26} weight="duotone" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          )}
        />
      </section>

      {/* Comparación de tarifas */}
      <section className="section home-fares" aria-labelledby="destinos-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="destinos-title">Elige tu viaje de cuatro días.</h2>
            <p>Cada paquete incluye vuelos desde Guayaquil o Quito, tres noches de hotel y traslados.</p>
          </div>
          <DestinationCards paquetes={PAQUETES} />
          <div className="cta-row cta-row--center">
            <StarBorder as={Link} to="/paquetes" theme="light" radius={999} color="#2e4869" backgroundColor="#ecba53" textColor="#1a2b40" className="star-cta">
              Ver todos los paquetes <ArrowRight size={18} aria-hidden="true" />
            </StarBorder>
            <Link to="/paquetes/galapagos-elemental#cotizar" className="link-cta">
              Cotizar Galápagos <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Servicios en mosaico */}
      <section className="section section--tint" aria-labelledby="servicios-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="servicios-title">Visas, seguros y traslados.</h2>
          </div>
          <ServicesBento />
        </div>
      </section>

      <section className="night on-blue night--destinations" aria-labelledby="night-title">
        <div className="wrap night__inner">
          <h2 id="night-title">¿Qué harás al aterrizar?</h2>
          <p className="night__lead">Descubre actividades en cada destino y consulta cuáles se pagan aparte.</p>
          <Defer minHeight={540}><DestinationAccordion /></Defer>
        </div>
      </section>

      {/* Accesos fotográficos */}
      <section className="section section--slim" aria-labelledby="vivir-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="vivir-title">Reserva, viaja, vive.</h2>
            <p>Del Caribe a las islas de Ecuador, en pareja, con amigos o en familia.</p>
          </div>
          <PeopleMosaic />
        </div>
      </section>

      {/* 7. Opiniones de clientes */}
      {TESTIMONIOS.length > 0 && <section className="section section--tint" aria-labelledby="htesti-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="htesti-title">¿Qué opinan nuestros clientes?</h2>
            <p>Viajeros y solicitantes que confiaron en nosotros.</p>
          </div>
          <Testimonials />
        </div>
      </section>}

      {/* 8. Preguntas frecuentes y confianza */}
      <section className="section" aria-labelledby="faq-title">
        <div className="wrap faq2">
          <div>
            <h2 id="faq-title">Preguntas frecuentes.</h2>
            <p className="lead faq2__lead">Lo que más nos preguntan antes de viajar.</p>

            <div className="faq-help">
              <SmartImage src={smaller(IMAGES.peopleAsesora, 600).src} alt={IMAGES.peopleAsesora.alt} className="faq-help__img" loading="lazy" />
              <div>
                <strong>¿No encuentras tu respuesta?</strong>
                <span>Un asesor te contesta por WhatsApp en horario de oficina.</span>
                <Button href={whatsappLink('¡Hola, Book&Travel! Tengo una pregunta.')} variant="primary" size="sm">
                  Pregúntanos
                </Button>
              </div>
            </div>
            <Link to="/registros-permisos" className="link-cta">
              Nuestros permisos <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <Faq items={HOME_FAQ.slice(0, 4)} />
        </div>
      </section>

    </>
  )
}
