import { Link } from 'react-router-dom'
import Flag, { VISA_FLAG } from '../components/Art/Flags.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { IMAGES } from '../data/images.js'
import Button from '../components/Button/Button.jsx'
import VisaForm from '../components/Forms/VisaForm.jsx'
import VisaPicker from '../components/VisaPicker/VisaPicker.jsx'
import { VisaProcess } from '../components/VisaPresentation/VisaPresentation.jsx'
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
      <PageHero
        crumbs={[{ label: 'Visas y autorizaciones de viaje' }]}
        background={IMAGES.nuevaYork}
        title="Visas para Estados Unidos y Europa."
        lead="Revisamos tu perfil, te explicamos los requisitos y preparamos contigo la solicitud de visa o autorización ESTA."
      >
        <Button href="#servicios">Comparar asesorías</Button>
        <Button href="#consulta" variant="ghost-light">Evaluar mi caso</Button>
      </PageHero>

      <section className="section" id="servicios" aria-labelledby="servicios-visa">
        <div className="wrap">
          <div className="visa-section-heading"><p className="visa-eyebrow">Elige tu destino</p><h2 id="servicios-visa">Requisitos y honorarios.</h2><p>Consulta qué incluye cada trámite y cuánto pagarías con la tarifa de estudiante.</p></div>
          <VisaPicker items={visas} />
          <p className="visa-hub-fine">Honorarios en USD por solicitante. Las tasas externas se pagan aparte.</p>
        </div>
      </section>

      <section className="section visa-rates" id="estudiantes" aria-labelledby="tarifas-title">
        <div className="wrap visa-rates__layout">
          <div className="visa-rates__intro">
            <p className="visa-eyebrow">Tarifa para estudiantes</p>
            <h2 id="tarifas-title"><span>50%</span> de descuento en tu asesoría de visa</h2>
            <p>Presenta tu certificado de matrícula vigente y paga la mitad por la consulta o la asesoría que elijas.</p>
            <Button href="#solicitud">Solicitar tarifa de estudiante</Button>
          </div>
          <div className="visa-rates__table">
            <table>
              <caption>Honorarios por persona <span>USD</span></caption>
              <thead>
                <tr><th scope="col">Servicio</th><th scope="col">General</th><th scope="col">Estudiante</th></tr>
              </thead>
              <tbody>
                {[CONSULTA, ...visas].map(v => (
                  <tr key={v.slug}>
                    <th scope="row">
                      {v.slug === 'consulta' ? <a href="#consulta">{v.name}</a> : (
                        <Link to={'/visas/' + v.slug}><Flag code={VISA_FLAG[v.slug]} width={30} />{v.name}</Link>
                      )}
                    </th>
                    <td>${v.general}</td>
                    <td><strong>${v.student}</strong><small>Ahorras ${v.general - v.student}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>El descuento es personal. No aplica a acompañantes, tasas consulares o gubernamentales, seguros ni paquetes.</p>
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
        <div className="wrap form-layout"><div><p className="visa-eyebrow">Asesoría de visas</p><h2>Cuéntanos adónde quieres ir.</h2><p className="split__text">Completa tus datos y continúa en WhatsApp para revisar y enviar tu consulta. Un asesor te orientará sobre el servicio que necesitas.</p><p className="fine">La aprobación y los plazos dependen de la autoridad.</p></div><VisaForm /></div>
      </section>
    </>
  )
}
