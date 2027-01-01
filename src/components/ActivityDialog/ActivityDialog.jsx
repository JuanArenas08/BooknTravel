import { useEffect, useId, useRef, useState } from 'react'
import { smaller } from '../../data/images.js'
import ItineraryScene from '../Art/ItineraryScene.jsx'
import Button from '../Button/Button.jsx'
import { Check, ChevronRight, X } from '../Icons/index.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import './ActivityDialog.css'

/** Botón «Ver detalles». Su zona de clic cubre toda la tarjeta, que debe tener position: relative. */
export function ActivityTrigger({ name, onOpen }) {
  return (
    <button type="button" className="activity-trigger" aria-haspopup="dialog" aria-label={`Ver detalles de ${name}`} onClick={onOpen}>
      <span className="activity-trigger__pill">Ver detalles <ChevronRight size={16} aria-hidden="true" /></span>
    </button>
  )
}

/**
 * Pop-up con el detalle de una actividad.
 * activity: { title, img, scene } de la tarjeta más la entrada de data/actividades.js, o null si está cerrado.
 */
export default function ActivityDialog({ activity, onClose }) {
  const dialog = useRef(null)
  const body = useRef(null)
  const heading = useRef(null)
  const titleId = useId()
  // Conserva la última actividad para que el contenido no desaparezca durante el cierre.
  const [shown, setShown] = useState(activity)
  if (activity && activity !== shown) setShown(activity)

  useEffect(() => {
    if (!activity) return
    dialog.current.showModal()
    body.current.scrollTop = 0
    dialog.current.scrollTop = 0
    heading.current.focus({ preventScroll: true })
  }, [activity])

  const close = () => dialog.current.close()
  // Al cerrar, el navegador devuelve el foco a la tarjeta; aquí debe quedar en el formulario.
  const goToQuote = () => {
    close()
    document.getElementById('cotizar')?.focus({ preventScroll: true })
  }

  return (
    <dialog ref={dialog} className="activity" aria-labelledby={titleId} onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) close() }}>
      {shown && (
        <div className="activity__sheet">
          <button type="button" className="activity__close" onClick={close} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
          <div className="activity__media">
            {shown.img
              ? <SmartImage src={smaller(shown.img, 900).src} alt={shown.img.alt} />
              : shown.scene && <ItineraryScene name={shown.scene} />}
          </div>
          <div className="activity__body" ref={body}>
            <h2 id={titleId} ref={heading} tabIndex={-1}>{shown.title}</h2>
            {shown.about.map((text) => <p key={text}>{text}</p>)}

            <h3>Datos que te van a gustar</h3>
            <dl className="activity__facts">
              {shown.facts.map(([label, text]) => (
                <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
              ))}
            </dl>

            <h3>Antes de ir</h3>
            <ul className="activity__tips">
              {shown.tips.map((tip) => <li key={tip}><Check size={18} aria-hidden="true" />{tip}</li>)}
            </ul>
          </div>
          <div className="activity__stub">
            <p>{shown.optional ? 'Actividad opcional, con costo adicional.' : 'La cotización es gratuita.'}</p>
            <Button href="#cotizar" size="sm" onClick={goToQuote}>Cotizar mi viaje</Button>
          </div>
        </div>
      )}
    </dialog>
  )
}
