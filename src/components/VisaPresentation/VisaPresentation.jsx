import { lazy, Suspense, useState } from 'react'
import Button from '../Button/Button.jsx'
import './VisaPresentation.css'

const DocumentModel = lazy(() => import('./DocumentModel.jsx'))
const base = import.meta.env.BASE_URL

export function DocumentStudio() {
  const [interactive, setInteractive] = useState(false)
  return (
    <figure className="document-studio">
      {interactive ? <Suspense fallback={<img src={base + 'photos/travel-documents.webp'} alt="" width="1400" height="1100" />}>
        <DocumentModel />
      </Suspense> : (
        <>
          <img src={base + 'photos/travel-documents.webp'} alt="Composición de documentos de viaje, carpeta y bolígrafo" width="1400" height="1100" loading="lazy" />
          <button type="button" className="document-studio__activate" onClick={() => setInteractive(true)}>Explorar en 3D</button>
        </>
      )}
      <figcaption>Tu documentación, preparada con cuidado.</figcaption>
    </figure>
  )
}

export function VisaFee({ visa }) {
  return (
    <div className="visa-fee-card">
      <p className="visa-eyebrow">Honorarios de asesoría</p>
      <div className="visa-fee-card__prices">
        <div><span>General</span><strong>${visa.general}</strong></div>
        <div><span>Estudiantes</span><strong>${visa.student}</strong><small>50% de descuento</small></div>
      </div>
      <p className="visa-fee-card__terms">USD por solicitante. Tasas externas aparte.<br />Tarifa de estudiante con matrícula vigente.</p>
      <Button href="#solicitud" variant="primary" className="btn--block">Solicitar asesoría</Button>
    </div>
  )
}

export function VisaFacts({ visa }) {
  return (
    <section className="visa-facts-section" id="datos" aria-labelledby="datos-title">
      <div className="wrap">
        <h2 id="datos-title" className="sr-only">Datos clave de {visa.name}</h2>
        <dl className="visa-facts-row">
          {visa.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
        <p className="visa-facts-section__note">Referencias generales. La autoridad determina las condiciones y los plazos.</p>
      </div>
    </section>
  )
}

export function VisaServices({ visa }) {
  return (
    <section className="section visa-services" id="incluye" aria-labelledby="incluye-title">
      <div className="wrap">
        <div className="visa-section-heading">
          <p className="visa-eyebrow">Asesoría de {visa.name}</p>
          <h2 id="incluye-title">Prepara tu solicitud.<br />Con acompañamiento.</h2>
          <p>Revisamos tu caso y te orientamos en cada etapa del trámite. Esto incluye nuestra asesoría.</p>
        </div>
        <div className="visa-services__layout">
          <div className="visa-services__visual">
            <DocumentStudio />
            <div className="visa-services__scope">
              <p>Honorarios por solicitante</p>
              <p><strong>${visa.general}</strong><span>general</span><span className="visa-services__student">${visa.student} para estudiantes</span></p>
            </div>
          </div>
          <ol className="visa-service-list">
            {visa.includes.map((text,i) => <li key={text}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{text}</h3></li>)}
          </ol>
        </div>
        <aside className="visa-exclusions" aria-label="Costos no incluidos">
          <div><p className="visa-eyebrow">Pagos aparte</p><h3>Una tarifa clara.<br />Sin confundir los costos.</h3></div>
          <div><ul>{visa.excludes.map(text => <li key={text}>{text}</li>)}</ul>{visa.note && <p className="visa-exclusions__note">{visa.note}</p>}</div>
        </aside>
        <p className="visa-services__decision">La aprobación y los plazos dependen de la autoridad. La asesoría no garantiza el resultado.</p>
      </div>
    </section>
  )
}

export function VisaProcess({ visa }) {
  const steps = [
    ['Cuéntanos tu plan', 'Completa el formulario o escríbenos por WhatsApp.'],
    ['Revisamos tu caso', 'Te explicamos los requisitos, los honorarios y las condiciones.'],
    ['Preparamos tu solicitud', 'Después del pago, trabajamos contigo según el servicio contratado.'],
    ['Seguimos contigo', 'Te acompañamos con el seguimiento del trámite. La autoridad decide el resultado.'],
  ]
  return (
    <section className="section visa-process" id="proceso" aria-labelledby="proceso-title">
      <div className="wrap">
        <div className="visa-section-heading">
          <p className="visa-eyebrow">{visa ? visa.name : 'Book&Travel'}</p>
          <h2 id="proceso-title">Así avanzamos contigo.</h2>
          <p>Desde tu primera consulta hasta el seguimiento de la solicitud.</p>
        </div>
        <ol className="visa-process__steps">
          {steps.map(([title,text],i) => <li key={title}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
        <Button href="#solicitud" variant="primary">Empezar mi consulta</Button>
      </div>
    </section>
  )
}
