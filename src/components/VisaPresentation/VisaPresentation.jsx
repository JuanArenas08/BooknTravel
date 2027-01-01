import Button from '../Button/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import Paper from '@mui/material/Paper'
import VisaChecklist from './VisaChecklist.jsx'
import VisaExclusions from './VisaExclusions.jsx'
import './VisaPresentation.css'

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
        <div className="visa-facts-section__heading">
          <p>Antes de comenzar</p>
          <h2 id="datos-title">Lo que debes saber</h2>
        </div>
        <dl className={`visa-facts-row${visa.facts.length === 2 ? ' visa-facts-row--two' : ''}`}>
          {visa.facts.map((fact, index) => (
            <Paper component="div" elevation={0} key={fact.label}
              className={`visa-fact${index === 0 ? ' visa-fact--featured' : ''}`}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Paper>
          ))}
        </dl>
        <p className="visa-facts-section__note">Referencias generales. La autoridad determina las condiciones y los plazos.</p>
      </div>
    </section>
  )
}

const SERVICE_PRESENTATIONS = {
  americana: ['Tu visa americana empieza por tu perfil.', 'Evaluación de tu caso, formulario DS-160, documentación y preparación para la entrevista. Revisa el alcance de la asesoría.'],
  esta: ['¿Puedes viajar con ESTA?', 'Antes de llenar la solicitud, revisamos si tu pasaporte es elegible. El pasaporte ecuatoriano por sí solo no permite solicitar ESTA.'],
  schengen: ['Organiza tu solicitud Schengen.', 'Formularios, reservas y carpeta documental, con orientación sobre los requisitos del país que corresponde.'],
  alemania: ['Prepara tu visita a Alemania.', 'Te orientamos en la solicitud Schengen y, si visitas a familiares, en los documentos de tu anfitrión.'],
}

export function VisaServices({ visa }) {
  const photo = visa.serviceImage ?? visa.image
  const [title, lead] = SERVICE_PRESENTATIONS[visa.slug] || [visa.name, visa.intro]
  return (
    <section className="section visa-services" id="incluye" aria-labelledby="incluye-title">
      <div className="wrap">
        <div className="visa-section-heading">
          <p className="visa-eyebrow">Asesoría de {visa.name}</p>
          <h2 id="incluye-title">{title}</h2>
          <p>{lead}</p>
        </div>
        <div className="visa-services__layout">
          <div className="visa-services__visual">
            <SmartImage src={photo.src} alt={photo.alt} className="visa-services__destination" loading="lazy" />
            <div className="visa-services__scope">
              <p>Honorarios por solicitante</p>
              <dl className="visa-services__prices">
                <div><dt>General</dt><dd>${visa.general}</dd></div>
                <div><dt>Estudiantes</dt><dd>${visa.student}</dd></div>
              </dl>
              <Button href="#solicitud" variant="primary">Solicitar asesoría</Button>
              <p className="visa-services__price-note">Tasas externas aparte. Tarifa de estudiante con matrícula vigente.</p>
            </div>
          </div>
          <div className="visa-services__included">
            <VisaChecklist visa={visa} />
          </div>
        </div>
        <VisaExclusions visa={visa} />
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
          {steps.map(([title, text], i) => (
            <Paper component="li" elevation={0} className="visa-process__card" key={title}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Paper>
          ))}
        </ol>
        <Button href="#solicitud" variant="primary">Empezar mi consulta</Button>
      </div>
    </section>
  )
}
