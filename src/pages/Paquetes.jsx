import BoardingPass from '../components/BoardingPass/BoardingPass.jsx'
import Button from '../components/Button/Button.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { WhatsAppIcon } from '../components/ui/Icons.jsx'
import PayInSteps from '../components/ui/PayInSteps.jsx'
import { PAQUETES } from '../data/paquetes.js'
import { whatsappLink } from '../data/site.js'
import { IMAGES } from '../data/images.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

export default function Paquetes() {
  usePageMeta({
    title: 'Paquetes turísticos desde Guayaquil y Quito | Book&Travel',
    description: 'Compara destinos, duración y precios de paquetes turísticos con salidas desde Guayaquil o Quito.',
  })
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Paquetes turísticos' }]}
        background={IMAGES.peopleCelebrando}
        title="Encuentra tu próximo viaje."
        lead="Compara nuestros destinos y elige el viaje que buscas. Consulta los servicios incluidos y las salidas disponibles."
      >
        <Button href="#catalogo">Comparar precios</Button>
        <Button href={whatsappLink('¡Hola, Book&Travel! Quiero cotizar un paquete turístico.')} variant="ghost-light" icon={<WhatsAppIcon />}>
          Cotiza por WhatsApp
        </Button>
      </PageHero>

      <section className="section section--tint" aria-labelledby="catalogo">
        <div className="wrap">
          <div className="section-head">
            <h2 id="catalogo">Compara nuestros paquetes.</h2>
            <p>Tarifas por persona, saliendo de Guayaquil o Quito. El precio final depende de fechas, ocupación y disponibilidad.</p>
          </div>
          <div className="passes">
            {PAQUETES.map((p) => (
              <BoardingPass key={p.slug} paquete={p} />
            ))}
          </div>
        </div>
      </section>

      <PayInSteps photo={IMAGES.catalogoReserva} />
    </>
  )
}
