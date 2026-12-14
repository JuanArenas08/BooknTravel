import { PageHero } from '../components/ui/Blocks.jsx'
import { PRIVACIDAD, TERMINOS } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

// Borradores aprobados (§13 y §14). Requieren revisión jurídica antes de publicar.
function LegalPage({ title, lead, items }) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} title={title} lead={lead} />
      <section className="section">
        <div className="wrap legal">
          <p className="legal__draft">Documento en revisión. Las condiciones de tu contrato prevalecen sobre este texto.</p>
          <ol>
            {items.map(([h, t]) => (
              <li key={h}>
                <h2>{h}</h2>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

export function Privacidad() {
  usePageMeta({ title: 'Política de privacidad | Book&Travel', description: 'Cómo Book&Travel trata los datos personales que nos compartes.' })
  return <LegalPage title="Política de privacidad" lead="Cómo tratamos y protegemos los datos que nos compartes." items={PRIVACIDAD} />
}

export function Terminos() {
  usePageMeta({ title: 'Términos y condiciones | Book&Travel', description: 'Condiciones generales de cotizaciones, reservas, pagos, visas y seguros de Book&Travel.' })
  return <LegalPage title="Términos y condiciones" lead="Condiciones generales de nuestros servicios." items={TERMINOS} />
}
