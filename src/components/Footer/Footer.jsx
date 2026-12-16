import { Link } from 'react-router-dom'
import { Clock, Envelope, MapPin, Phone } from '../Icons/index.jsx'
import Logo from '../Logo/Logo.jsx'
import Button from '../Button/Button.jsx'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '../ui/Icons.jsx'
import { SITE, mailLink, telLink, whatsappLink } from '../../data/site.js'
import { publishedVisas } from '../../data/visas.js'
import { PAQUETES } from '../../data/paquetes.js'
import { openConsent } from '../../lib/consent.js'
import './Footer.css'

const short = (name) => name.replace(' Todo Incluido', '').replace(' Ciudad y Compras', '').replace(' Elemental', '')

// Footer compacto (lámina 12): marca y contacto, tres columnas de enlaces y una barra legal.
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="ft on-blue">
      <div className="wrap">
        <div className="ft__top">
          <p className="ft__cta">
            ¿Listo para tu próximo viaje? <span>Un asesor te responde por WhatsApp.</span>
          </p>
          <Button href={whatsappLink()} variant="primary" size="sm" icon={<WhatsAppIcon />}>
            Escríbenos
          </Button>
        </div>

        <div className="ft__grid">
          <div className="ft__brand">
            <Logo onBlue height={30} />
            <p className="ft__slogan">{SITE.slogan}</p>
            <ul className="ft__contact">
              <li>
                <MapPin size={18} />
                <span>Edificio Bolívar, piso 2, of. 203, centro de Guayaquil</span>
              </li>
              <li>
                <Phone size={18} />
                <a href={telLink}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <Envelope size={18} />
                <a href={mailLink}>{SITE.email}</a>
              </li>
              <li>
                <Clock size={18} />
                <span>Lun a vie 09:00 a 17:30, sáb 09:00 a 13:00</span>
              </li>
            </ul>
            <ul className="ft__social" aria-label="Redes sociales @bookandtravel.ec">
              <li>
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon width="24" height="24" />
                </a>
              </li>
              <li>
                <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon width="24" height="24" />
                </a>
              </li>
              <li>
                <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <TikTokIcon width="24" height="24" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="f-viajes">
            <h2 id="f-viajes">Viajes</h2>
            <ul className="ft__links">
              {PAQUETES.map((p) => (
                <li key={p.slug}>
                  <Link to={`/paquetes/${p.slug}`}>{short(p.name)}</Link>
                </li>
              ))}
              <li>
                <Link to="/seguros">Seguros de viaje</Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-visas">
            <h2 id="f-visas">Visas</h2>
            <ul className="ft__links">
              {publishedVisas().map((v) => (
                <li key={v.slug}>
                  <Link to={`/visas/${v.slug}`}>{v.code === 'USA' ? 'Estados Unidos' : v.name.replace('Visa ', '')}</Link>
                </li>
              ))}
              <li>
                <Link to="/visas#estudiantes" className="ft__accent">
                  50% estudiantes
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-agencia">
            <h2 id="f-agencia">Agencia</h2>
            <ul className="ft__links">
              <li>
                <Link to="/nosotros">Nosotros</Link>
              </li>
              <li>
                <Link to="/contacto">Contacto</Link>
              </li>
              <li>
                <Link to="/registros-permisos">Registros y permisos</Link>
              </li>
              <li>
                <Link to="/visas#consulta">Consulta personalizada</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="ft__bottom">
          <p>
            © {year} Book&Travel | {SITE.classification} | RUC {SITE.ruc}
          </p>
          <nav aria-label="Políticas y legales">
            <ul>
              <li><Link to="/privacidad">Privacidad</Link></li>
              <li><Link to="/terminos">Términos</Link></li>
              <li><Link to="/reembolsos">Reembolsos</Link></li>
              <li><Link to="/cookies">Cookies</Link></li>
              <li><Link to="/privacidad#tus-datos">Eliminar mis datos</Link></li>
              <li><Link to="/licencias">Licencias</Link></li>
              <li>
                <button type="button" onClick={openConsent}>
                  Configurar cookies
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
