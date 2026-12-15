import { CONFIG, SITE } from '../data/site.js'
import { PageHero } from '../components/ui/Blocks.jsx'
import { COOKIES, LICENCIAS, PRIVACIDAD, REEMBOLSOS, TERMINOS } from '../data/content.js'
import { openConsent } from '../lib/consent.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

// Borradores (§13 y §14). Requieren revisión jurídica antes de publicar.
function LegalPage({ title, lead, items, updated = 'diciembre de 2026', children }) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} title={title} lead={lead} />
      <section className="section">
        <div className="wrap legal">
          <p className="legal__draft">Documento en revisión jurídica. Última actualización: {updated}. Las condiciones de tu contrato prevalecen sobre este texto.</p>
          {children}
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

// Solicitudes sobre datos personales: abren un correo ya redactado (no hay cuentas en la web).
const mail = (subject, body) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
const REQUESTS = [
  ['Eliminar mis datos', mail('Eliminar mis datos', 'Hola, Book&Travel. Solicito la eliminación de mis datos personales.\n\nNombre:\nTeléfono o correo con el que les escribí:\n')],
  ['Darme de baja de promociones', mail('BAJA de promociones', 'Hola, Book&Travel. No deseo recibir más promociones.\n\nCorreo o teléfono:\n')],
  ['Ver o corregir mis datos', mail('Acceso o corrección de mis datos', 'Hola, Book&Travel. Quiero saber qué datos tienen sobre mí y corregirlos si hace falta.\n\nNombre:\nTeléfono o correo:\n')],
]

export function Privacidad() {
  usePageMeta({ title: 'Política de privacidad | Book&Travel', description: 'Cómo Book&Travel trata, protege y elimina los datos personales que nos compartes.' })
  return (
    <LegalPage title="Política de privacidad" lead="Cómo tratamos, protegemos y eliminamos los datos que nos compartes." items={PRIVACIDAD}>
      <div className="legal__tools" id="tus-datos">
        <h2>Tus datos, cuando quieras</h2>
        <p>Elige una opción: se abrirá tu correo con el mensaje listo. Respondemos en un máximo de 15 días.</p>
        <ul>
          {REQUESTS.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="legal__tool">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </LegalPage>
  )
}

export function Terminos() {
  usePageMeta({ title: 'Términos y condiciones | Book&Travel', description: 'Condiciones generales de cotizaciones, reservas, pagos, visas y seguros de Book&Travel.' })
  return <LegalPage title="Términos y condiciones" lead="Condiciones generales de nuestros servicios." items={TERMINOS} />
}

export function Reembolsos() {
  usePageMeta({ title: 'Política de reembolsos | Book&Travel', description: 'Cuándo y cómo se devuelven pagos de asesorías, paquetes y seguros en Book&Travel.' })
  return <LegalPage title="Política de reembolsos" lead="Qué se devuelve, qué no y cómo pedirlo." items={REEMBOLSOS} />
}

export function Cookies() {
  usePageMeta({ title: 'Política de cookies | Book&Travel', description: 'Qué guarda esta web en tu navegador y cómo cambiar tu elección.' })
  return (
    <LegalPage title="Política de cookies" lead="Qué guarda esta web en tu navegador y cómo cambiarlo." items={COOKIES}>
      <p>
        <button type="button" className="legal__tool" onClick={openConsent}>
          Configurar cookies
        </button>
        {!CONFIG.analyticsId && <span className="legal__note"> Por ahora la analítica no está activada.</span>}
      </p>
    </LegalPage>
  )
}

export function Licencias() {
  usePageMeta({ title: 'Licencias y créditos | Book&Travel', description: 'Fuentes, fotografías y componentes que usa la web de Book&Travel y sus licencias.' })
  return <LegalPage title="Licencias y créditos" lead="Fuentes, fotos y componentes que usa esta web." items={LICENCIAS} />
}
