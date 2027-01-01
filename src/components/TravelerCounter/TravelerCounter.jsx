import { useId } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Minus, Plus } from '../Icons/index.jsx'
import './TravelerCounter.css'

/**
 * Ilustración plana de viajero en colores de la marca.
 * kind: adult | child; variant: a (pelo corto) | b (pelo largo). Tamaño fijo para no mover el diseño.
 */
const SKIN = ['#f1c9a5', '#d9a47a', '#b9805a']
const SHIRT = ['var(--blue)', 'var(--yellow)', '#5b7fa8']
function Figure({ kind, variant, index, scale = 1 }) {
  const child = kind === 'child'
  const skin = SKIN[index % SKIN.length]
  const shirt = SHIRT[(index + (child ? 1 : 0)) % SHIRT.length]
  const hair = '#1a2b40'
  if (child) {
    return (
      <svg width={34 * scale} height={58 * scale} viewBox="0 0 34 58" aria-hidden="true">
        <rect x="11" y="40" width="5" height="16" rx="2.5" fill="#1a2b40" />
        <rect x="18" y="40" width="5" height="16" rx="2.5" fill="#1a2b40" />
        <rect x="7" y="22" width="20" height="22" rx="8" fill={shirt} />
        <rect x="3" y="24" width="5" height="14" rx="2.5" fill={shirt} />
        <rect x="26" y="24" width="5" height="14" rx="2.5" fill={shirt} />
        <circle cx="17" cy="12" r="9" fill={skin} />
        {variant === 'b' ? (
          <>
            <path d="M8 12a9 9 0 0 1 18 0c-3-3-6-4-9-4s-6 1-9 4z" fill={hair} />
            <circle cx="6.5" cy="13" r="3" fill={hair} />
            <circle cx="27.5" cy="13" r="3" fill={hair} />
          </>
        ) : (
          <path d="M7.5 11a9.5 9.5 0 0 1 19 0H7.5z" fill="var(--yellow-600)" />
        )}
        <circle cx="14" cy="13" r="1.1" fill="#1a2b40" />
        <circle cx="20" cy="13" r="1.1" fill="#1a2b40" />
        <path d="M14.5 16.5q2.5 2 5 0" stroke="#1a2b40" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg width={42 * scale} height={84 * scale} viewBox="0 0 42 84" aria-hidden="true">
      <rect x="13" y="54" width="7" height="28" rx="3.5" fill="#1a2b40" />
      <rect x="22" y="54" width="7" height="28" rx="3.5" fill="#1a2b40" />
      {variant === 'b' ? <path d="M9 30q12-6 24 0l4 30H5z" fill={shirt} /> : <rect x="8" y="27" width="26" height="32" rx="10" fill={shirt} />}
      <rect x="2" y="30" width="7" height="22" rx="3.5" fill={shirt} />
      <rect x="33" y="30" width="7" height="22" rx="3.5" fill={shirt} />
      <circle cx="21" cy="14" r="11" fill={skin} />
      {variant === 'b' ? (
        <path d="M9 15a12 12 0 0 1 24 0v10c-2 0-3-2-3-4v-6c-3-3-6-4-9-4s-6 1-9 4v6c0 2-1 4-3 4z" fill={hair} />
      ) : (
        <path d="M10 13a11 11 0 0 1 22 0c-4-3-7-4-11-4s-7 1-11 4z" fill={hair} />
      )}
      <circle cx="17.5" cy="15.5" r="1.3" fill="#1a2b40" />
      <circle cx="24.5" cy="15.5" r="1.3" fill="#1a2b40" />
      <path d="M18 19.5q3 2.2 6 0" stroke="#1a2b40" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Infant({ stroller = false, scale = 1 }) {
  return stroller ? (
    <svg width={40 * scale} height={48 * scale} viewBox="0 0 40 48" aria-hidden="true">
      <path d="M8 16h25l-3 15H12z" fill="var(--blue)" />
      <path d="M8 16a12 12 0 0 1 12-12v12z" fill="var(--yellow)" />
      <circle cx="24" cy="12" r="5" fill="#f1c9a5" />
      <path d="M5 11l3 5M12 31l-2 9m20-9 2 9M9 40h24" fill="none" stroke="#1a2b40" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="11" cy="41" r="4" fill="#1a2b40" /><circle cx="31" cy="41" r="4" fill="#1a2b40" />
      <circle cx="11" cy="41" r="1.5" fill="#fff" /><circle cx="31" cy="41" r="1.5" fill="#fff" />
    </svg>
  ) : (
    <svg width={24 * scale} height={30 * scale} viewBox="0 0 24 30" aria-hidden="true">
      <path d="M5 18q7-8 14 0l-2 10H7z" fill="#f6b63c" stroke="#1a2b40" strokeWidth=".7" />
      <circle cx="12" cy="10" r="7" fill="#f1c9a5" stroke="#1a2b40" strokeWidth=".6" />
      <path d="M9 8q1-2 3-2" fill="none" stroke="#785440" strokeWidth="1" strokeLinecap="round" />
      <circle cx="10" cy="11" r=".7" fill="#1a2b40" /><circle cx="14" cy="11" r=".7" fill="#1a2b40" />
      <path d="M10 14q2 1.4 4 0" fill="none" stroke="#1a2b40" strokeWidth=".7" strokeLinecap="round" />
    </svg>
  )
}

function Stepper({ label, hint, value, min, max, onChange, addDisabled = false }) {
  const id = useId()
  return (
    <div className="tc__step">
      <div>
        <span className="tc__label" id={id}>
          {label}
        </span>
        <span className="tc__hint">{hint}</span>
      </div>
      <div className="tc__controls" role="group" aria-labelledby={id}>
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Quitar ${label.toLowerCase()}`}>
          <Minus size={18} weight="bold" />
        </button>
        <output className="tc__value tabular" aria-live="polite">
          {value}
        </output>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max || addDisabled} aria-label={`Agregar ${label.toLowerCase()}`}>
          <Plus size={18} weight="bold" />
        </button>
      </div>
    </div>
  )
}

/**
 * Contador de viajeros con escena animada: cada adulto o niño agregado aparece
 * como una figura; al quitarlo, sale con animación.
 */
export default function TravelerCounter({ adults, kids, infants, onAdults, onKids, onInfants, error }) {
  const reduce = useReducedMotion()
  const people = [
    ...Array.from({ length: adults }, (_, i) => ({ key: `a${i}`, kind: 'adult', variant: i % 2 ? 'b' : 'a', index: i, carrying: i < infants })),
    ...Array.from({ length: kids }, (_, i) => ({ key: `k${i}`, kind: 'child', variant: i % 2 ? 'a' : 'b', index: i + 1 })),
    ...Array.from({ length: Math.max(0, infants - adults) }, (_, i) => ({ key: `stroller${i}`, kind: 'stroller', index: i })),
  ]
  // Con muchos viajeros las figuras se reducen para que siempre quepan en la escena
  const scale = Math.min(1, 7 / Math.max(people.length, 1))
  return (
    <div className={`tc ${error ? 'has-error' : ''}`}>
      <div className="tc__scene" aria-hidden="true">
        <AnimatePresence initial={false}>
          {people.map((p) => (
            <motion.span
              key={p.key}
              className="tc__fig"
              data-kind={p.kind}
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.4 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.4 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              {p.kind === 'stroller' ? <Infant stroller scale={Math.max(scale, 0.28)} /> : <Figure kind={p.kind} variant={p.variant} index={p.index} scale={Math.max(scale, 0.28)} />}
              {p.kind === 'adult' && <AnimatePresence initial={false}>{p.carrying && (
                <motion.span className="tc__baby" data-carrying="true"
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.6 }} transition={{ duration: reduce ? 0 : .22 }}>
                  <Infant scale={Math.max(scale, 0.28)} />
                </motion.span>
              )}</AnimatePresence>}
            </motion.span>
          ))}
        </AnimatePresence>
        <span className="tc__ground" />
      </div>
      <Stepper label="Adultos" hint="12 años o más" value={adults} min={infants > 0 ? 1 : 0} max={9} onChange={onAdults} />
      <Stepper label="Niños" hint="De 2 a 11 años" value={kids} min={0} max={8} onChange={onKids} />
      <Stepper label="Infantes" hint="De 0 a 1 año" value={infants} min={0} max={8} onChange={onInfants} addDisabled={adults < 1} />
      {adults < 1 && <p className="tc__notice">Agrega al menos un adulto para incluir infantes.</p>}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
