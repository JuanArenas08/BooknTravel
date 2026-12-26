import { useId, useState } from 'react'
import { AlertCircle, Minus, Plus } from '../Icons/index.jsx'
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number'
import Button from '../Button/Button.jsx'
import { SEGURO } from '../../data/content.js'
import './InsuranceCalculator.css'

export const formatUSD = (n) => `$${n.toFixed(2)}`

// Valor estimado = días × viajeros × 5.75 (§7.1). Se calcula en centavos para evitar
// errores de coma flotante: 15 × 1 = $86.25 · 10 × 2 = $115.00.
export function estimateTotal(days, travelers) {
  return Math.round(days * travelers * Math.round(SEGURO.dailyRate * 100)) / 100
}

const INT = /^\d+$/
function check(raw, label) {
  const v = String(raw).trim()
  if (v === '') return `Escribe el número de ${label}.`
  if (!/^-?\d*([.,]\d+)?$/.test(v)) return `Escribe solo números.`
  if (/[.,]/.test(v)) return `Usa un número entero, sin decimales.`
  if (!INT.test(v) || Number(v) <= 0) return `Debe ser un número entero mayor que 0.`
  if (Number(v) > 365) return `Escribe un número de hasta 365.`
  return null
}

function Stepper({ label, unit, value, onChange, error }) {
  const id = useId()
  const n = Number(value)
  const step = (d) => {
    const base = INT.test(String(value)) ? n : 0
    onChange(String(Math.max(1, base + d)))
  }
  return (
    <div className={`stepper ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="stepper__label">
        {label}
      </label>
      <div className="stepper__box">
        <button type="button" onClick={() => step(-1)} aria-label={`Restar un ${unit}`} disabled={INT.test(String(value)) && n <= 1}>
          <Minus size={20} />
        </button>
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          inputMode="numeric"
          autoComplete="off"
          className="tabular"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <button type="button" onClick={() => step(1)} aria-label={`Sumar un ${unit}`}>
          <Plus size={20} />
        </button>
      </div>
      {error && (
        <p className="field__error" id={`${id}-err`} role="alert">
          <AlertCircle size={16} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

/**
 * Calculadora referencial del seguro Schengen (lámina 04 y 10).
 * No emite pólizas ni confirma precio final.
 */
export default function InsuranceCalculator({ onQuote, initialDays = 15 }) {
  const [days, setDays] = useState(String(initialDays))
  const [travelers, setTravelers] = useState('1')
  const dErr = check(days, 'días')
  const tErr = check(travelers, 'viajeros')
  const valid = !dErr && !tErr
  const total = valid ? estimateTotal(Number(days), Number(travelers)) : 0

  return (
    <div className="calc">
      <div className="calc__rate">
        <p className="calc__title">Calcula tu seguro Schengen</p>
        <p>
          <strong className="tabular">${SEGURO.dailyRate.toFixed(2)}</strong> por día y persona
        </p>
      </div>
      <div className="calc__inputs">
        <Stepper label="Días de viaje" unit="día" value={days} onChange={setDays} error={dErr} />
        <Stepper label="Viajeros" unit="viajero" value={travelers} onChange={setTravelers} error={tErr} />
      </div>
      <div className="calc__total" aria-live="polite">
        <span className="calc__total-label">Total estimado</span>
        {valid ? (
          <span className="calc__amount tabular" aria-hidden="true">
            $<SlidingNumber number={total} decimalPlaces={2} />
          </span>
        ) : (
          <span className="calc__amount calc__amount--off">Corrige los datos</span>
        )}
        <span className="sr-only">{valid ? `Total estimado ${formatUSD(total)}` : 'Sin total: corrige los datos'}</span>
      </div>
      <Button
        variant="primary"
        className="btn--block"
        disabled={!valid}
        aria-disabled={!valid}
        onClick={() => valid && onQuote?.({ valid, days: Number(days), travelers: Number(travelers), total })}
      >
        Cotiza tu seguro
      </Button>
      <p className="calc__legal">Valor referencial. Tu asesor confirma el precio final.</p>
    </div>
  )
}
