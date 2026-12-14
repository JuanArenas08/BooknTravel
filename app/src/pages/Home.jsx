import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { FileText, MapPin, Receipt, ShieldCheck, UsersThree, Island, Buildings, Umbrella, FlagBanner, Desktop, Star, Bank, Van } from '@phosphor-icons/react'
import PromoCountdown from '../components/PromoCountdown/PromoCountdown.jsx'
import SoftAurora from '../components/reactbits/SoftAurora/SoftAurora.jsx'
import CircularCarousel from '../components/reactbits/CircularCarousel/CircularCarousel.jsx'
import SpecularButton from '../components/reactbits/SpecularButton/SpecularButton.jsx'
import StarBorder from '../components/reactbits/StarBorder/StarBorder.jsx'
import LogoLoop from '../components/reactbits/LogoLoop/LogoLoop.jsx'
import ServicesBento from '../components/ServicesBento/ServicesBento.jsx'
import DestinationCards from '../components/DestinationCards/DestinationCards.jsx'
import Button from '../components/Button/Button.jsx'
import Faq from '../components/Faq/Faq.jsx'
import QuickQuote from '../components/QuickQuote/QuickQuote.jsx'
import SplitFlapText from '../components/reactbits/SplitFlapText/SplitFlapText.jsx'
import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import IconBadge from '../components/ui/IconBadge.jsx'
import { PAQUETES } from '../data/paquetes.js'
import { HOME_FAQ } from '../data/content.js'
import { whatsappLink } from '../data/site.js'
import { IMAGES, smaller } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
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

      {/* 2. Confianza */}
      <section className="trust2" aria-label="Por qué confiar en Book&Travel">
        <ul className="wrap trust2__list">
          {[
            [FileText, 'Agencia formal', 'Agencia de Viajes Dual con RUC'],
            [MapPin, 'Oficina física', 'Centro de Guayaquil'],
            [Receipt, 'Factura y contrato', 'En todos los paquetes'],
            [UsersThree, 'Atención personal', 'Presencial o virtual'],
          ].map(([Icon, t, d]) => (
            <li key={t}>
              <IconBadge icon={Icon} size="lg" />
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

      {/* 4. Banda oscura: promesa + momentos (React Bits: SoftAurora, ScrollReveal, CircularCarousel, SpecularButton) */}
      <section className="night on-blue" aria-labelledby="night-title">
        <div className="night__bg" aria-hidden="true">
          <SoftAurora color1="#5b7fa8" color2="#ecba53" spectrum={0} speed={0.35} brightness={0.7} bandHeight={0.42} enableMouseInteraction={false} clickPulse={false} />
        </div>
        <div className="wrap night__inner">
          <h2 id="night-title" className="sr-only">Momentos que te esperan</h2>
          <ScrollReveal baseOpacity={0.2} enableBlur={false} baseRotation={0} containerClassName="statement__reveal" textClassName="statement__text night__text">
            De la visa al regreso a casa, contigo.
          </ScrollReveal>
          <p className="night__lead">Arrastra para recorrer algunos de los lugares que puedes conocer con nosotros.</p>
          <div className="night__carousel">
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

      {/* 6. Todo lo que gestionamos (React Bits: LogoLoop) */}
      <section className="loop-band" aria-label="Destinos y servicios que gestionamos">
        <LogoLoop
          logos={LOOP_ITEMS}
          speed={45}
          gap={20}
          logoHeight={56}
          pauseOnHover
          fadeOut
          ariaLabel="Destinos y servicios"
          renderItem={(item) => (
            <Link to={item.to} className="loop-chip">
              <item.icon size={26} weight="duotone" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          )}
        />
      </section>

      {/* 6. Preguntas frecuentes y confianza */}
      <section className="section" aria-labelledby="faq-title">
        <div className="wrap faq2">
          <div>
            <h2 id="faq-title">Preguntas frecuentes.</h2>
            <p className="lead faq2__lead">Lo que más nos preguntan antes de viajar.</p>

            <div className="cta-row">
              <Button href={whatsappLink('¡Hola, Book&Travel! Tengo una pregunta.')} variant="secondary" size="sm">
                Pregúntanos por WhatsApp
              </Button>
              <Link to="/registros-permisos" className="link-cta">
                Nuestros permisos <ChevronRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Faq items={HOME_FAQ.slice(0, 4)} />
        </div>
      </section>

    </>
  )
}
