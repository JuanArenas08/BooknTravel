import { useId } from 'react'
import { motion } from 'motion/react'
import { CheckCircle } from '../Icons/index.jsx'
import Flag from '../Art/Flags.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { IMAGES, smaller } from '../../data/images.js'
import './CityPicker.css'

const CITIES = [
  { value: 'GYE', name: 'Guayaquil', code: 'GYE', img: IMAGES.guayaquil },
  { value: 'UIO', name: 'Quito', code: 'UIO', img: IMAGES.quito },
]

/** Ciudad de salida como tarjetas con foto. La elegida se tiñe de azul y muestra un check. */
export default function CityPicker({ photos, value, onChange, error, legend = 'Ciudad de salida' }) {
  const id = useId()
  return (
    <fieldset className={`field city ${error ? 'has-error' : ''}`} aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="field__label">{legend}</legend>
      <div className="city__row">
        {CITIES.map((c) => {
          const on = value === c.value
          return (
            <label key={c.value} className={`city__card ${on ? 'is-on' : ''}`}>
              <input type="radio" name={`${id}-city`} value={c.value} checked={on} onChange={() => onChange(c.value)} className="sr-only" />
              <SmartImage src={smaller(photos?.[c.code] ?? c.img, 600).src} alt="" className="city__photo" loading="lazy" />
              <span className="city__shade" aria-hidden="true" />
              <Flag code={c.value} width={34} className="city__flag" title={`Bandera de ${c.name}`} />
              <span className="city__text">
                <strong>{c.name}</strong>
                <span className="tabular">{c.code}</span>
              </span>
              {on && (
                <motion.span className="city__check" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}>
                  <CheckCircle size={30} weight="fill" aria-hidden="true" />
                </motion.span>
              )}
            </label>
          )
        })}
      </div>
      {error && (
        <p className="field__error" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}
