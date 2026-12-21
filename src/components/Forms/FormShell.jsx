import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2, RotateCcw, XCircle } from '../Icons/index.jsx'
import Button from '../Button/Button.jsx'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import { Checkbox } from './Fields.jsx'
import { whatsappLink, CONFIG } from '../../data/site.js'
import './Forms.css'

/**
 * Contenedor común de formularios: consentimientos (§13), honeypot,
 * estados enviando / éxito / error (lámina 12) y alternativa por WhatsApp.
 */
export default function FormShell({ form, title, intro, submitLabel, whatsappText, minors = false, children }) {
  const { status, submit, reset } = form

  if (!CONFIG.formEndpoint) return (
    <div className="form-card form-card--contact">
      {title && <h3 className="form-card__title">{title}</h3>}
      <p className="form-card__intro">Cuéntanos qué necesitas por WhatsApp. Un asesor te ayudará a preparar tu cotización.</p>
      <Button href={whatsappLink(whatsappText)} variant="whatsapp" icon={<WhatsAppIcon />}>
        Consultar por WhatsApp
      </Button>
    </div>
  )

  if (status === 'success') return <FormDone reset={reset} whatsappText={whatsappText} />

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {title && <h3 className="form-card__title">{title}</h3>}
      {intro && <p className="form-card__intro">{intro}</p>}

      <div className="form-grid">{children}</div>


      <Consents form={form} minors={minors} />

      {status === 'error' && <SendError problem={form.problem} />}

      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={status === 'sending'} aria-disabled={status === 'sending'} icon={status === 'sending' ? <Loader2 className="spin" /> : null}>
          {status === 'sending' ? 'Enviando…' : submitLabel}
        </Button>
        <Button href={whatsappLink(whatsappText)} variant="whatsapp" icon={<WhatsAppIcon />}>
          Prefiero WhatsApp
        </Button>
      </div>
      <p className="fine form-note">No te pediremos pasaporte, cédula ni documentos por este formulario.</p>
    </form>
  )
}

export function FormDone({ reset, whatsappText }) {
  return (
    <div className="form-card form-done" role="status" aria-live="polite">
      <CheckCircle2 size={40} className="form-done__icon ok" aria-hidden="true" />
      <h3>Recibimos tu solicitud.</h3>
      <p>Nuestro equipo se comunicará contigo para ayudarte.</p>
      <div className="form-done__actions">
        <Button variant="secondary" size="sm" icon={<RotateCcw />} onClick={reset}>
          Enviar otra solicitud
        </Button>
        <Button href={whatsappLink(whatsappText)} variant="whatsapp" size="sm" icon={<WhatsAppIcon />}>
          Escribir por WhatsApp
        </Button>
      </div>
    </div>
  )
}

/** Mensaje de error según la causa (sin conexión, límite de envíos o servidor). */
export function SendError({ problem }) {
  return (
    <p className="form-error" role="alert">
      <XCircle size={20} aria-hidden="true" />
      {problem === 'offline'
        ? 'Parece que no tienes conexión. Tus datos siguen aquí: revisa tu internet y vuelve a enviar.'
        : problem === 'limit'
          ? 'Ya recibimos varias solicitudes desde este equipo. Espera unos minutos o escríbenos por WhatsApp.'
          : 'No pudimos enviar tu solicitud. Tus datos siguen aquí: inténtalo nuevamente o escríbenos por WhatsApp.'}
    </p>
  )
}

/**
 * Consentimientos: privacidad (obligatorio), promociones (opcional) y, si la
 * solicitud incluye menores, autorización de su madre, padre o representante.
 */
export function Consents({ form, minors = false }) {
  const { field, values, errors } = form
  return (
    <div className="form-consents">
      <div className="hp" aria-hidden="true">
        <label>
          No llenar este campo
          <input tabIndex={-1} autoComplete="off" {...field('website')} />
        </label>
      </div>
      <Checkbox name="privacy" checked={values.privacy} onChange={field('privacy').onChange} error={errors.privacy}>
        He leído y acepto la{' '}
        <Link to="/privacidad" target="_blank" rel="noopener">
          Política de Privacidad
        </Link>{' '}
        y autorizo el tratamiento de mis datos para gestionar mi solicitud.
      </Checkbox>
      <Checkbox name="marketing" checked={values.marketing} onChange={field('marketing').onChange}>
        Deseo recibir promociones y novedades de Book&Travel. <span className="field__opt">(opcional, puedes darte de baja cuando quieras)</span>
      </Checkbox>
      {minors && (
        <Checkbox name="guardian" checked={Boolean(values.guardian)} onChange={field('guardian').onChange} error={errors.guardian}>
          Soy madre, padre o representante legal de los menores de edad de esta solicitud y autorizo el uso de sus edades solo para preparar la cotización.
        </Checkbox>
      )}
    </div>
  )
}
