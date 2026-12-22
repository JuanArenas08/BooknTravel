import { lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from '../components/Icons/index.jsx'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Island, Buildings, Umbrella, FlagBanner, Desktop, Star, Bank, Van } from '../components/Icons/index.jsx'
import PromoCountdown from '../components/PromoCountdown/PromoCountdown.jsx'
import SpecularButton from '../components/reactbits/SpecularButton/SpecularButton.jsx'
import StarBorder from '../components/reactbits/StarBorder/StarBorder.jsx'
import ServicesBento from '../components/ServicesBento/ServicesBento.jsx'
import DestinationCards from '../components/DestinationCards/DestinationCards.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import QuickQuote from '../components/QuickQuote/QuickQuote.jsx'
import SplitFlapText from '../components/reactbits/SplitFlapText/SplitFlapText.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import PeopleMosaic from '../components/PeopleMosaic/PeopleMosaic.jsx'
import TrustArt from '../components/Art/TrustArt.jsx'
import { Testimonials } from '../components/Testimonials/Testimonials.jsx'
import { TESTIMONIOS } from '../data/content.js'
import { PAQUETES } from '../data/paquetes.js'
import { HOME_FAQ } from '../data/content.js'
import { whatsappLink } from '../data/site.js'
import { IMAGES, smaller } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Defer from '../components/ui/Defer.jsx'
import { LOW_POWER } from '../lib/perf.js'

// Piezas pesadas (WebGL, GSAP, carrusel 3D): se descargan aparte y solo al acercarse.
const SoftAurora = lazy(() => import('../components/reactbits/SoftAurora/SoftAurora.jsx'))
const CircularCarousel = lazy(() => import('../components/reactbits/CircularCarousel/CircularCarousel.jsx'))
import LogoLoop from '../components/reactbits/LogoLoop/LogoLoop.jsx'
const ScrollReveal = lazy(() => import('../components/reactbits/ScrollReveal/ScrollReveal.jsx'))
import './Home.css'

// Inicio: bloques con formato propio (documento maestro §4).
const MOMENTS = PAQUETES.flatMap((p) =>
  (p.moments || []).filter((m) => m.img).map((m) => ({ src: smaller(m.img, 700).src, alt: m.img.alt, title: m.title, subtitle: p.name }))
)
const LOOP_ITEMS = [
  { icon: Island, title: 'Galápagos', label: 'Galápagos', to: '/paquetes/galapagos-elemental' },
  { icon: Buildings, title: 'Panamá', label: 'Panamá', to: '/paquetes/panama-ciudad-compras' },
  { icon: Umbrella, title: 'Punta Cana', label: 'Punta Cana', to: '/paquetes/punta-cana' },
  { icon: FlagBanner, title: 'Visa americana', label: 'Visa americana', to: '/visas/americana' },
  { icon: Desktop, title: 'ESTA', label: 'ESTA', to: '/visas/esta' },
  { icon: Star, title: 'Visa Schengen', label: 'Visa Schengen', to: '/visas/schengen' },
  { icon: Bank, title: 'Visa Alemania', label: 'Visa Alemania', to: '/visas/alemania' },
  { icon: ShieldCheck, title: 'Seguro Schengen', label: 'Seguro Schengen', to: '/seguros' },
  { icon: Van, title: 'Traslado al aeropuerto', label: 'Traslado al aeropuerto', to: '/paquetes' },
]
export default function Home() {
  const navigate = useNavigate()
  const [loopPaused, setLoopPaused] = useState(false)
  usePageMeta({
    title: 'Book&Travel | Agencia de viajes en Guayaquil: visas, paquetes y seguros',
    description: 'Cotiza paquetes a Galápagos, Panamá y Punta Cana, asesoría de visas y seguros de viaje. Oficina en el centro de Guayaquil. Reserva, viaja, vive.',
  })


  return (
    <>
      {/* 1. Hero con cotizador */}
      <section className="hero2 on-blue" aria-labelledby="hero-title">
        <SmartImage src={IMAGES.galapagosPlaya.src} alt="" className="hero2__bg smart-img--dark" fetchPriority="high" />
        <div className="wrap hero2__inner">
          <div className="hero2__copy">
            <h1 id="hero-title">
              Reserva, viaja, <span>vive.</span>
            </h1>
            <p className="hero2__lead">Visas, paquetes y seguros de viaje con una agencia de Guayaquil que te acompaña de principio a fin.</p>
            <div className="hero2__board" aria-label="Próximos destinos">
              <span className="hero2__board-label">Próximos destinos</span>
              <SplitFlapText
                words={['GALAPAGOS', 'PANAMA', 'PUNTA CANA']}
                padTo={10}
                charset="alpha"
                fontSize={30}
                tileColor="#1a2b40"
                textColor="#ecba53"
                tileRadius={5}
                gap={4}
                cycleDelay={3200}
                flipsPerChar={6}
                depth={0.4}
                className="hero2__flap"
              />
            </div>
          </div>
          <div className="hero2__quote">
            <PromoCountdown />
            <QuickQuote />
            <p className="hero2__fine">Cotizar no tiene costo. Un asesor confirma disponibilidad y precio final.</p>
          </div>
        </div>
      </section>

      {/* Accesos rápidos a destinos y servicios */}
      <section className="loop-band" aria-label="Destinos y servicios que gestionamos" data-paused={loopPaused}>
        <div className="wrap loop-band__heading">
          <h2>Explora nuestros destinos y servicios</h2>
          <button type="button" className="loop-band__toggle" onClick={() => setLoopPaused((paused) => !paused)}>
            {loopPaused ? 'Reanudar movimiento' : 'Pausar movimiento'}
          </button>
        </div>
        <LogoLoop
          logos={LOOP_ITEMS}
          speed={loopPaused ? 0 : 45}
          gap={20}
          logoHeight={56}
          pauseOnHover
          fadeOut={!loopPaused}
          ariaLabel="Destinos y servicios"
          renderItem={(item, key, isPrimary) => (
            <Link to={item.to} className="loop-chip" tabIndex={isPrimary ? undefined : -1}>
              <item.icon size={26} weight="duotone" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          )}
        />
      </section>

      {/* 2. Confianza */}
      <section className="trust2" aria-label="Por qué confiar en Book&Travel">
        <ul className="wrap trust2__list">
          {[
            ['formal', 'Agencia formal', 'Agencia de Viajes Dual con RUC'],
            ['oficina', 'Oficina física', 'Centro de Guayaquil'],
            ['factura', 'Factura y contrato', 'En todos los paquetes'],
            ['personal', 'Atención personal', 'Presencial o virtual'],
          ].map(([art, t, d]) => (
            <li key={t}>
              <TrustArt name={art} />
              <span>
                <strong>{t}</strong>
                <span>{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Destinos: Accordion Gallery */}
      <section className="section" aria-labelledby="destinos-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="destinos-title">Elige tu próximo destino.</h2>
            <p>4 días y 3 noches con vuelos, hotel y traslados. Saliendo de Guayaquil o Quito.</p>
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

      {/* 3b. Personas viajando (fotos reales) */}
      <section className="section section--slim" aria-labelledby="vivir-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="vivir-title">Viajar se siente así.</h2>
            <p>Playas, ciudades y aventuras para vivir en pareja, con amigos o en familia.</p>
          </div>
          <PeopleMosaic />
        </div>
      </section>

      {/* 4. Banda oscura: promesa + momentos (React Bits: SoftAurora, ScrollReveal, CircularCarousel, SpecularButton) */}
      <section className="night on-blue" aria-labelledby="night-title">
        <div className="night__bg" aria-hidden="true">
          {!LOW_POWER && (
          <Defer minHeight={0} margin="200px" fill>
          <SoftAurora color1="#5b7fa8" color2="#ecba53" spectrum={0} speed={0.35} brightness={0.7} bandHeight={0.42} enableMouseInteraction={false} clickPulse={false} />
          </Defer>
          )}
        </div>
        <div className="wrap night__inner">
          <h2 id="night-title" className="sr-only">Momentos que te esperan</h2>
          <Defer minHeight={120} fallback={<p className="statement__text night__text night__text--static">De la visa al regreso a casa, contigo.</p>}>
          <ScrollReveal baseOpacity={0.2} enableBlur={false} baseRotation={0} containerClassName="statement__reveal" textClassName="statement__text night__text">
            De la visa al regreso a casa, contigo.
          </ScrollReveal>
          </Defer>
          <p className="night__lead">Arrastra para recorrer algunos de los lugares que puedes conocer con nosotros.</p>
          <div className="night__carousel">
            <Defer minHeight={420} fill>
            <CircularCarousel
              items={MOMENTS}
              preset="cylinder"
              autoplay="none"
              cardWidth={240}
              aspectRatio={0.78}
              gap={22}
              fadeColor="#1a2b40"
              cornerRadius={22}
              captions
              draggable
            />
            </Defer>
          </div>
          <div className="cta-row cta-row--center">
            <SpecularButton size="lg" radius={999} baseColor="#5b7fa8" lineColor="#ecba53" textColor="#ffffff" tint="#ecba53" tintOpacity={0.12} onClick={() => navigate('/paquetes')}>
              Explorar paquetes
            </SpecularButton>
          </div>
        </div>
      </section>

      {/* 5. Servicios en mosaico */}
      <section className="section section--tint" aria-labelledby="servicios-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="servicios-title">Todo para tu viaje, en un solo lugar.</h2>
          </div>
          <ServicesBento />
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
