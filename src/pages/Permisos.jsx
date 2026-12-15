import { FileText } from '../components/Icons/index.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { PERMISOS } from '../data/content.js'
import { SITE } from '../data/site.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

// Registros y permisos (§12). Muestra el estado real: no afirma inspección aprobada.
export default function Permisos() {
  usePageMeta({
    title: 'Registros y permisos | Book&Travel',
    description: 'Book&Travel, Agencia de Viajes Dual con RUC 0993394427001. Consulta nuestros registros y su estado.',
  })
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Nosotros', to: '/nosotros' }, { label: 'Registros y permisos' }]}
        title="¡Viaja con una agencia de confianza!"
        lead="En Book&Travel trabajamos con responsabilidad, transparencia y compromiso. Contamos con documentación y registros que respaldan nuestra actividad turística, para brindarte mayor seguridad al contratar nuestros servicios."
      />
      <section className="section">
        <div className="wrap">
          <dl className="id-card">
            <div>
              <dt>Nombre comercial</dt>
              <dd>Book&Travel</dd>
            </div>
            <div>
              <dt>Clasificación</dt>
              <dd>{SITE.classification}</dd>
            </div>
            <div>
              <dt>RUC</dt>
              <dd className="tabular">{SITE.ruc}</dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>Guayaquil</dd>
            </div>
          </dl>

          <ul className="permits">
            {PERMISOS.map((d) => (
              <li key={d.title} className="permit">
                <FileText size={28} aria-hidden="true" className="permit__icon" />
                <div className="permit__body">
                  <h2>{d.title}</h2>
                  <p className="tabular">{d.detail}</p>
                  <span className={`status ${d.pending ? 'status--pending' : 'status--neutral'}`}>{d.status}</span>
                </div>
                {d.pdf ? (
                  <a className="btn btn--secondary btn--sm" href={d.pdf} target="_blank" rel="noopener noreferrer">
                    Ver documento PDF<span className="sr-only">: {d.title}</span>
                  </a>
                ) : (
                  <span className="permit__soon">PDF disponible pronto</span>
                )}
              </li>
            ))}
          </ul>
          <p className="fine permits__note">
            Los documentos se publican depurados, sin datos innecesarios. El estado de cada registro se actualiza cuando cambia. Los sellos oficiales no se usan como aval comercial.
          </p>
        </div>
      </section>
    </>
  )
}
