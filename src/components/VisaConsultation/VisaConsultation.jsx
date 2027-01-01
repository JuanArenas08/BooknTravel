import VisaSignpost from '../Art/VisaSignpost.jsx'
import Button from '../Button/Button.jsx'
import { Buildings, GraduationCap, HandCoins, Info, Receipt, UserFocus, WarningCircle } from '../Icons/index.jsx'
import Highlight from '../ui/Highlight.jsx'
import { CONSULTA } from '../../data/visas.js'
import { whatsappLink } from '../../data/site.js'
import './VisaConsultation.css'

const POINT_ICONS = { descuento: HandCoins, modalidad: Buildings, pago: Receipt, reembolso: WarningCircle, informacion: Info }

export default function VisaConsultation() {
  return (
    <section className="section" id="consulta" aria-labelledby="consulta-title">
      <div className="wrap visa-consultation">
        <div>
          <p className="visa-eyebrow">Antes de empezar</p>
          <h2 id="consulta-title">¿No sabes qué <Highlight>trámite necesitas?</Highlight></h2>
          <p>Una consulta personalizada para analizar tu perfil laboral, económico, familiar y migratorio, y orientarte sobre requisitos, costos y opciones.</p>
          <dl className="consultation-rates">
            <div><dt><UserFocus size={28} />Tarifa general</dt><dd>${CONSULTA.general}</dd></div>
            <div><dt><GraduationCap size={28} />Estudiante</dt><dd>${CONSULTA.student}</dd></div>
          </dl>
          <Button href={whatsappLink('¡Hola, Book&Travel! Quiero agendar una consulta personalizada.')}>Agendar mi consulta</Button>
        </div>
        <div className="visa-consultation__conditions">
          <div className="visa-consultation__head">
            <h3>Qué debes saber</h3>
            <VisaSignpost />
          </div>
          <ul>
            {CONSULTA.points.map(({ key, lead, text }) => {
              const Icon = POINT_ICONS[key]
              return (
                <li key={key} className={`consultation-point consultation-point--${key}`}>
                  <span className="consultation-point__icon"><Icon size={26} /></span>
                  <p><strong>{lead}</strong> {text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
