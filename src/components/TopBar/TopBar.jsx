import { Clock, Mail, Phone } from '../Icons/index.jsx'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import { SITE, mailLink, telLink, whatsappLink } from '../../data/site.js'
import './TopBar.css'

// Barra superior de servicio (como en aerolíneas): horario y canales de contacto.
export default function TopBar() {
  return (
    <div className="topbar on-blue">
      <div className="wrap topbar__row">
        <p className="topbar__hours">
          <Clock size={16} aria-hidden="true" /> Lun a vie 09:00 a 17:30 <span aria-hidden="true">|</span> Sáb 09:00 a 13:00
        </p>
        <span className="topbar__agency">Agencia de viajes en Guayaquil</span>
        <ul className="topbar__links">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="16" height="16" /> WhatsApp
            </a>
          </li>
          <li>
            <a href={telLink}>
              <Phone size={16} aria-hidden="true" /> {SITE.phoneDisplay}
            </a>
          </li>
          <li className="topbar__mail">
            <a href={mailLink}>
              <Mail size={16} aria-hidden="true" /> {SITE.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
