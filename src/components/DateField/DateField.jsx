import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Popper from '@mui/material/Popper'
import Tooltip from '@mui/material/Tooltip'
import { DayPicker } from 'react-day-picker'
import { es } from 'react-day-picker/locale/es'
import { CalendarBlank, WarningCircle } from '../Icons/index.jsx'
import 'react-day-picker/style.css'
import '../Forms/Forms.css'
import './DateField.css'

// Utilidades de fecha (hora local, sin UTC)
const pad = (n) => String(n).padStart(2, '0')
const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const fromIso = (v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) return null
  const [y, m, d] = v.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null
}
const isoToText = (v) => (fromIso(v) ? v.split('-').reverse().join('/') : '')

/** Convierte lo escrito (dd/mm/aaaa) a ISO si es una fecha real; si no, devuelve el texto. */
function textToValue(text) {
  const m = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!m) return text
  const iso = `${m[3]}-${m[2]}-${m[1]}`
  return fromIso(iso) ? iso : `invalid:${text}`
}

/** Máscara: solo dígitos, barras automáticas, máximo 8 dígitos (dd/mm/aaaa). */
function mask(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
}

/**
 * Campo de fecha accesible: se puede escribir (dd/mm/aaaa) o elegir en un mini calendario.
 * value: fecha ISO (aaaa-mm-dd) o texto incompleto; onChange(value).
 */
export default function DateField({ label, value, onChange, onBlur, error, min, max, name, hint, compact = false }) {
  const id = useId()
  const [text, setText] = useState(isoToText(value) || (value && !value.startsWith('invalid:') && !/^\d{4}/.test(value) ? value : ''))
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const box = useRef(null)
  const pop = useRef(null)

  // Si el valor cambia desde fuera (calendario o reinicio), sincroniza el texto
  useEffect(() => {
    if (fromIso(value)) setText(isoToText(value))
    else if (!value) setText('')
  }, [value])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (wrap.current?.contains(e.target) || pop.current?.contains(e.target)) return
      setOpen(false)
    }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  // Lleva el foco al día activo sin desplazar la página. (El autoFocus del calendario
  // enfocaba antes de que el Popper se posicionara y la página saltaba al inicio.)
  useEffect(() => {
    if (!open) return
    let r2
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        const btn = pop.current?.querySelector('button[tabindex="0"]') || pop.current?.querySelector('.rdp-day_button:not([disabled])')
        btn?.focus({ preventScroll: true })
      })
    })
    return () => {
      cancelAnimationFrame(r1)
      cancelAnimationFrame(r2)
    }
  }, [open])

  const minD = fromIso(min)
  const maxD = fromIso(max)
  const selected = fromIso(value) || undefined
  const msgId = `${id}-msg`

  return (
    <div className={`field datefield ${compact ? 'datefield--compact' : ''} ${error ? 'has-error' : ''}`} ref={wrap}>
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <div className="datefield__box" ref={box}>
        <input
          id={id}
          name={name}
          className="field__control datefield__input tabular"
          inputMode="numeric"
          autoComplete="off"
          placeholder="dd/mm/aaaa"
          maxLength={10}
          value={text}
          onChange={(e) => {
            const t = mask(e.target.value)
            setText(t)
            onChange(t ? textToValue(t) : '')
          }}
          onBlur={onBlur}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error || hint ? msgId : undefined}
        />
        <Tooltip title={open ? 'Cerrar calendario' : 'Elegir en el calendario'} arrow>
          <button
            type="button"
            className="datefield__btn"
            aria-label={open ? 'Cerrar calendario' : 'Abrir calendario'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <CalendarBlank size={22} weight="duotone" />
          </button>
        </Tooltip>
        <Popper open={open} anchorEl={box.current} placement="bottom-start" style={{ zIndex: 60 }} modifiers={[{ name: 'offset', options: { offset: [0, 8] } }, { name: 'flip', enabled: true }]}>
          <div ref={pop}>
            <motion.div
              className="datefield__pop"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-label={`Calendario: ${label}`}
            >
              <DayPicker
                mode="single"
                locale={es}
                selected={selected}
                defaultMonth={selected || minD || new Date()}
                startMonth={minD}
                endMonth={maxD}
                disabled={[...(minD ? [{ before: minD }] : []), ...(maxD ? [{ after: maxD }] : [])]}
                onSelect={(d) => {
                  if (!d) return
                  onChange(toIso(d))
                  setText(isoToText(toIso(d)))
                  setOpen(false)
                }}
              />
            </motion.div>
          </div>
        </Popper>
      </div>
      {error ? (
        <p className="field__error" id={msgId} role="alert">
          <WarningCircle size={18} weight="fill" aria-hidden="true" /> {error}
        </p>
      ) : (
        hint && (
          <p className="field__hint" id={msgId}>
            {hint}
          </p>
        )
      )}
    </div>
  )
}
