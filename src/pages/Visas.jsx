import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import VisaForm from '../components/Forms/VisaForm.jsx'
import SmartImage from '../components/ui/SmartImage.jsx'
import { DocumentStudio, VisaProcess } from '../components/VisaPresentation/VisaPresentation.jsx'
import { CONSULTA, publishedVisas } from '../data/visas.js'
import { whatsappLink } from '../data/site.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'
import './visa-hub.css'

export default function Visas() {
  const visas = publishedVisas()
  usePageMeta({
    title: 'Asesoría de visas | Book&Travel Guayaquil',
    description: 'Asesoría para visa americana B1/B2, ESTA, Schengen y Alemania. Consulta personalizada desde $20 y 50% de descuento para estudiantes.',
  })
  return (
    <>
      <section className="section visa-hub-hero">
        <div className="wrap visa-hub-hero__grid">
          <div>
            <nav className="crumbs" aria-label="Ruta de navegación"><ol><li><Link to="/">Inicio</Link></li><li><span aria-hidden="true">/</span> <span aria-current="page">Visas</span></li></ol></nav>
            <p className="visa-eyebrow">Visas y autorizaciones de viaje</p>
            <h1>Tu próximo viaje.<br />Una solicitud bien preparada.</h1>
            <p>Elige tu destino. Revisamos tu perfil, te explicamos los requisitos y te acompañamos durante el trámite.</p>
            <div className="visa-hub-actions"><Button href="#servicios">Encontrar mi asesoría</Button><a href="#consulta">Evaluar mi caso</a></div>
          </div>
          <DocumentStudio />
        </div>
      </section>

      <section className="section" id="servicios" aria-labelledby="servicios-visa">
        <div className="wrap">
          <div className="visa-section-heading"><p className="visa-eyebrow">Elige tu destino</p><h2 id="servicios-visa">La asesoría que tu viaje necesita.</h2><p>Compara el alcance y los honorarios antes de comenzar.</p></div>
          <div className="visa-offerings">
            {visas.map(v => (
              <article className="visa-offering" key={v.slug}>
                <SmartImage src={v.image.src} alt={v.image.alt} className="visa-offering__photo" loading="lazy" />
                <div className="visa-offering__body">
                  <h3>{v.name}</h3><p>{v.short}</p>
                  <div className="visa-offering__fees"><span>General <strong>${v.general}</strong></span><span>Estudiantes <strong>${v.student}</strong></span></div>
                  <Link to={'/visas/' + v.slug}>Conocer la asesoría<span className="sr-only"> de {v.name}</span></Link>
                </div>
              </article>
            ))}
          </div>
          <p className="visa-hub-fine">Honorarios en USD por solicitante. Las tasas externas se pagan aparte.</p>
        </div>
      </section>

      <section className="section visa-rates" id="estudiantes" aria-labelledby="tarifas-title">
        <div className="wrap visa-rates__layout">
          <div><p className="visa-eyebrow">Para estudiantes activos</p><p className="visa-rates__saving">50<span>%</span></p><h2 id="tarifas-title">La misma asesoría.<br />La mitad de honorarios.</h2><p>Presenta tu certificado de matrícula vigente. El descuento aplica al estudiante, sin extenderse a acompañantes, tasas externas, paquetes ni seguros.</p></div>
          <div className="visa-rates__table">
            <table><caption>Honorarios por solicitante, en USD</caption><thead><tr><th scope="col">Asesoría</th><th scope="col">General</th><th scope="col">Estudiante</th></tr></thead><tbody>
              {[CONSULTA,...visas].map(v => <tr key={v.slug}><th scope="row"><a href={v.slug === 'consulta' ? '#consulta' : import.meta.env.BASE_URL + 'visas/' + v.slug + '/'}>{v.name}</a></th><td>${v.general}</td><td>${v.student}</td></tr>)}
            </tbody></table>
            <p>Las tasas consulares y gubernamentales no están incluidas.</p>
          </div>
        </div>
      </section>

      <section className="section" id="consulta" aria-labelledby="consulta-title">
        <div className="wrap visa-consultation">
          <div><p className="visa-eyebrow">Antes de empezar</p><h2 id="consulta-title">¿No sabes qué trámite necesitas?</h2><p>Una consulta personalizada para analizar tu perfil laboral, económico, familiar y migratorio, y orientarte sobre requisitos, costos y opciones.</p>
            <div className="visa-consultation__price"><p><strong>${CONSULTA.general}</strong> general</p><p><strong>${CONSULTA.student}</strong> estudiante</p></div>
            <p className="visa-hub-fine">Atención en oficina o virtual.</p><Button href={whatsappLink('¡Hola, Book&Travel! Quiero agendar una consulta personalizada.')}>Agendar mi consulta</Button>
          </div>
          <div className="visa-consultation__conditions"><h3>Qué debes saber</h3><ul>{CONSULTA.points.map(point => <li key={point}>{point}</li>)}</ul><p>La información general sobre visas no tiene costo.</p></div>
        </div>
      </section>

      <VisaProcess />
      <section className="section section--tint visa-request" id="solicitud" aria-label="Formulario de asesoría">
        <div className="wrap form-layout"><div><p className="visa-eyebrow">Da el primer paso</p><h2>Cuéntanos adónde quieres ir.</h2><p className="split__text">Completa tus datos y continúa en WhatsApp para revisar y enviar tu consulta. Un asesor te orientará sobre el servicio que necesitas.</p><p className="fine">La aprobación y los plazos dependen de la autoridad.</p></div><VisaForm /></div>
      </section>
    </>
  )
}
