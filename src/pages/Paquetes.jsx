import BoardingPass from '../components/BoardingPass/BoardingPass.jsx'
import Button from '../components/Button/Button.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { WhatsAppIcon } from '../components/ui/Icons.jsx'
import PayInSteps from '../components/ui/PayInSteps.jsx'
import { PAQUETES } from '../data/paquetes.js'
import { whatsappLink } from '../data/site.js'
import HeroPhotos from '../components/HeroPhotos/HeroPhotos.jsx'
import { IMAGES } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

export default function Paquetes() {
  usePageMeta({
    title: 'Paquetes turísticos desde Guayaquil y Quito | Book&Travel',
    description: 'Galápagos Elemental desde $499, Panamá Ciudad y Compras desde $549 y Punta Cana Todo Incluido desde $899. 4 días y 3 noches.',
  })
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Paquetes turísticos' }]}
        aside={<HeroPhotos main={IMAGES.peopleAmigosPlaya} side={IMAGES.peoplePuntaCana} chip="4 días y 3 noches con vuelos, hotel y traslados" />}
        title="Tu próxima aventura comienza aquí."
        lead="Descubre destinos increíbles con nuestros paquetes turísticos y disfruta de viajar con la tranquilidad de tener todo organizado."
      >
        <Button href={whatsappLink('¡Hola, Book&Travel! Quiero cotizar un paquete turístico.')} variant="primary" icon={<WhatsAppIcon />}>
          Cotiza por WhatsApp
        </Button>
      </PageHero>

      <section className="section section--tint" aria-labelledby="catalogo">
        <div className="wrap">
          <div className="section-head">
            <h2 id="catalogo">Paquetes de 4 días y 3 noches</h2>
            <p>Tarifas por persona, saliendo de Guayaquil o Quito. El precio final depende de fechas, ocupación y disponibilidad.</p>
          </div>
          <div className="passes">
            {PAQUETES.map((p) => (
              <BoardingPass key={p.slug} paquete={p} />
            ))}
          </div>
        </div>
      </section>

      <PayInSteps />
    </>
  )
}
