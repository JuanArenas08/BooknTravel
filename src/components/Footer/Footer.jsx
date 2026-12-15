import { Link } from 'react-router-dom'
import { ChevronRight, Phone as PhoneLine } from '../Icons/index.jsx'
import { Clock, Envelope, MapPin, Phone } from '../Icons/index.jsx'
import Logo from '../Logo/Logo.jsx'
import Button from '../Button/Button.jsx'
import IconBadge from '../ui/IconBadge.jsx'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '../ui/Icons.jsx'
import { SITE, mailLink, telLink, whatsappLink } from '../../data/site.js'
import { publishedVisas } from '../../data/visas.js'
import { PAQUETES } from '../../data/paquetes.js'
import { openConsent } from '../../lib/consent.js'
import './Footer.css'

// Footer (documento maestro §15, lámina 12), organizado como el de una aerolínea:
// franja de acción, columnas de enlaces con íconos de un solo sistema y barra legal.
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer on-blue">
      <div className="wrap">
        <div className="sf-cta">
          <div>
            <p className="sf-cta__title">¿Listo para tu próximo viaje?</p>
            <p className="sf-cta__text">Un asesor te responde por WhatsApp en horario de oficina.</p>
          </div>
          <div className="sf-cta__actions">
            <Button href={whatsappLink()} variant="primary" icon={<WhatsAppIcon />}>
              Escríbenos por WhatsApp
            </Button>
            <Button href={telLink} variant="ghost-light" icon={<PhoneLine />}>
              {SITE.phoneDisplay}
            </Button>
          </div>
        </div>

        <div className="sf-grid">
          <div className="sf-brand">
            <Logo onBlue height={32} />
            <p className="sf-brand__slogan">{SITE.slogan}</p>
            <p>Somos tu aliado para descubrir el mundo.</p>
            <ul className="sf-social" aria-label="Redes sociales @bookandtravel.ec">
              <li>
                <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon width="22" height="22" />
                </a>
              </li>
              <li>
                <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon width="22" height="22" />
                </a>
              </li>
              <li>
                <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <TikTokIcon width="22" height="22" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="f-paquetes">
            <h2 id="f-paquetes">Paquetes</h2>
            <ul className="sf-links">
              {PAQUETES.map((p) => (
                <li key={p.slug}>
                  <Link to={`/paquetes/${p.slug}`}>
                    <span className="sf-code">{p.code}</span>
                    <span>{p.name.replace(' Todo Incluido', '').replace(' Ciudad y Compras', '')}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/paquetes" className="sf-more">
                  Todos los paquetes <ChevronRight size={16} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-visas">
            <h2 id="f-visas">Servicios de visas</h2>
            <ul className="sf-links">
              {publishedVisas().map((v) => (
                <li key={v.slug}>
                  <Link to={`/visas/${v.slug}`}>
                    <span className="sf-code">{v.code}</span>
                    <span>{v.code === 'USA' ? 'Estados Unidos' : v.name.replace('Visa ', '')}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/visas#consulta">
                  <span className="sf-code">1:1</span>
                  <span>Consulta 1 a 1</span>
                </Link>
              </li>
              <li>
                <Link to="/visas#estudiantes">
                  <span className="sf-code sf-code--accent">50%</span>
                  <span>Estudiantes</span>
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="f-agencia">
            <h2 id="f-agencia">La agencia</h2>
            <ul className="sf-links sf-links--plain">
              <li><Link to="/nosotros">Nosotros</Link></li>
              <li><Link to="/seguros">Seguros de viaje</Link></li>
              <li><Link to="/registros-permisos">Registros y permisos</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </nav>

        </div>

  <div className="sf-contact-wrap" aria-labelledby="f-contacto">
            <h2 id="f-contacto">Contacto</h2>
            <ul className="sf-contact">
              <li>
                <IconBadge icon={MapPin} tone="onDark" />
                <span>
                  {SITE.address}, Guayaquil
                  <small>{SITE.reference}</small>
                </span>
              </li>
              <li>
                <IconBadge icon={Phone} tone="onDark" />
                <a href={telLink}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <IconBadge icon={Envelope} tone="onDark" />
                <a href={mailLink}>{SITE.email}</a>
              </li>
              <li>
                <IconBadge icon={Clock} tone="onDark" />
                <span>
                  Lun a vie 09:00 a 17:30
                  <small>Sábado 09:00 a 13:00. Domingo cerrado</small>
                </span>
              </li>
            </ul>
          </div>

        <nav className="sf-policies" aria-label="Políticas y legales">
          <ul>
            <li><Link to="/privacidad">Privacidad</Link></li>
            <li><Link to="/terminos">Términos y condiciones</Link></li>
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

        <div className="sf-legal">
          <p>© {year} Book&Travel. Todos los derechos reservados.</p>
          <p>
            {SITE.classification} <span aria-hidden="true">|</span> RUC {SITE.ruc}
          </p>
        </div>
      </div>
    </footer>
  )
}
