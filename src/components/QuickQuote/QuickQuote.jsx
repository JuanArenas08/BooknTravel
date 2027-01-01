import { useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number'
import { AlertCircle, ChevronRight, Luggage, ShieldCheck, Stamp } from '../Icons/index.jsx'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import DateField from '../DateField/DateField.jsx'
import SquishSwitch from '../reactbits/SquishSwitch/SquishSwitch.jsx'
import { PAQUETES } from '../../data/paquetes.js'
import { CONSULTA, publishedVisas } from '../../data/visas.js'
import { whatsappLink } from '../../data/site.js'
import { requestMessage, requestSource } from '../../lib/whatsapp-request.js'
import { estimateTotal, formatUSD } from '../../lib/insurance.js'
import { dateProblem, formatDate, isoMax, isoToday } from '../../lib/forms.js'
import './QuickQuote.css'

/**
 * Cotizador del hero (inspirado en los buscadores de aerolíneas).
 * No vende ni reserva: arma un mensaje de WhatsApp para el asesor (documento maestro §1.3).
 */
const TABS = [
  { id: 'paquetes', label: 'Paquetes', icon: Luggage },
  { id: 'visas', label: 'Visas', icon: Stamp },
  { id: 'seguros', label: 'Seguros', icon: ShieldCheck },
]

const range = (n) => Array.from({ length: n }, (_, i) => i + 1)

export default function QuickQuote({ trip, onTripChange, journey, setJourney }) {
  const uid = useId()
  const reduce = useReducedMotion()
  const [tab, setTab] = useState('paquetes')
  const [dir, setDir] = useState(1)
  const tabRefs = useRef({})
  const go = (next) => {
    const a = TABS.findIndex((t) => t.id === tab)
    const b = TABS.findIndex((t) => t.id === next)
    setDir(b >= a ? 1 : -1)
    setTab(next)
  }

  const onKey = (e, i) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = TABS[(i + dir + TABS.length) % TABS.length].id
    go(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="qq">
      <div className="qq__tabs" role="tablist" aria-label="¿Qué quieres cotizar?">
        {TABS.map((t, i) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[t.id] = el)}
              role="tab"
              id={`${uid}-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`${uid}-panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              className="qq__tab"
              onClick={() => go(t.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              {t.label}
              {tab === t.id && !reduce && <motion.span layoutId={`${uid}-tabbar`} className="qq__tab-bar" />}
            </button>
          )
        })}
      </div>
      <div className="qq__viewport">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={tab}
            role="tabpanel"
            id={`${uid}-panel-${tab}`}
            aria-labelledby={`${uid}-tab-${tab}`}
            className="qq__panel"
            initial={reduce ? false : { opacity: 0, x: 28 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -28 * dir }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === 'paquetes' && <PaquetesTab uid={uid} trip={trip} onTripChange={onTripChange}
              journey={journey} setJourney={setJourney} />}
            {tab === 'visas' && <VisasTab uid={uid} />}
            {tab === 'seguros' && <SegurosTab uid={uid} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div className={`qq__field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            className="qq__error"
            id={`${id}-err`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <AlertCircle size={16} aria-hidden="true" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Valor animado: los dígitos ruedan (Animate UI SlidingNumber) y la etiqueta se desliza. */
function AnimatedPrice({ value, decimals = 0 }) {
  return (
    <strong className="tabular qq__amount" aria-hidden="true">
      $<SlidingNumber number={value} decimalPlaces={decimals} />
    </strong>
  )
}

function Swap({ k, children, className }) {
  const reduce = useReducedMotion()
  return (
    <span className={`qq__swap ${className || ''}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={k}
          initial={reduce ? false : { y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Result({ label, value, decimals, srValue, note, noteKey, badge, wa, to, toLabel, blocked, journey }) {
  const { pathname } = useLocation()
  const message = requestMessage(wa, {}, requestSource(pathname, 'cotizar'))
  return (
    <div className="qq__result">
      <div className="qq__price">
        <span>{label}</span>
        <span className="qq__price-row">
          <AnimatedPrice value={value} decimals={decimals} />
          <AnimatePresence>
            {badge && (
              <motion.span
                className="qq__badge"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                {badge}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="sr-only" aria-live="polite">{srValue}</span>
        {note && (
          <small>
            <Swap k={noteKey || note}>{note}</Swap>
          </small>
        )}
      </div>
      <div className="qq__actions">
        <a
          className="qq__cta"
          href={blocked ? undefined : whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={blocked || undefined}
          role={blocked ? 'link' : undefined}
          onClick={(e) => blocked && e.preventDefault()}
        >
          <WhatsAppIcon /> Cotizar por WhatsApp
        </a>
        <Link className="qq__more" to={to} state={journey ? { journey } : undefined}>
          {toLabel} <ChevronRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

function PaquetesTab({ uid, trip: p, onTripChange, journey, setJourney }) {
  const { city, date, people } = journey
  const update = patch => setJourney(prev => ({ ...prev, ...patch }))
  const [touched, setTouched] = useState(false)
  const estimate = p.price * Number(people)
  const group = people === '1' ? '1 viajero' : people + ' viajeros'
  const complete = /^\d{2}\/\d{2}\/\d{4}$/.test(date) || /^\d{4}-/.test(date) || date.startsWith('invalid:')
  const dateError = date && (complete || touched) ? dateProblem(date) : null
  const msg = `¡Hola, Book&Travel! Quiero cotizar ${p.name}: salida desde ${city}${date && !dateError ? `, fecha tentativa ${formatDate(date)}` : ''}, ${people} ${people === '1' ? 'viajero' : 'viajeros'}.`
  return (
    <>
      <div className="qq__grid qq__grid--4">
        <Field id={`${uid}-dest`} label="Destino">
          <select id={`${uid}-dest`} value={p.slug} onChange={(e) => onTripChange(e.target.value)}>
            {PAQUETES.map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.name}
              </option>
            ))}
          </select>
        </Field>
        <Field id={`${uid}-city`} label="Salida desde">
          <select id={`${uid}-city`} value={city} onChange={(e) => update({ city: e.target.value })}>
            <option>Guayaquil</option>
            <option>Quito</option>
          </select>
        </Field>
        <DateField
          compact
          label="Fecha tentativa"
          value={date}
          error={dateError}
          min={isoToday()}
          max={isoMax()}
          onChange={date => update({ date })}
          onBlur={() => setTouched(true)}
        />
        <Field id={`${uid}-ppl`} label="Viajeros">
          <select id={`${uid}-ppl`} value={people} onChange={(e) => update({ people: e.target.value })}>
            {range(9).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
      </div>
      <Result
        label={`Estimado para ${group} desde`}
        value={estimate}
        srValue={`Desde ${estimate} dólares para ${group}`}
        note={`${p.duration} · ${city} a ${p.airport}`}
        noteKey={p.slug + city}
        wa={msg}
        journey={journey}
        blocked={Boolean(date && dateProblem(date))}
        to={`/paquetes/${p.slug}`}
        toLabel="Ver el paquete"
      />
    </>
  )
}

function VisasTab({ uid }) {
  const options = [...publishedVisas(), CONSULTA]
  const [slug, setSlug] = useState(options[0].slug)
  const [student, setStudent] = useState(false)
  const v = options.find((x) => x.slug === slug)
  const fee = student ? v.student : v.general
  const msg = `¡Hola, Book&Travel! Me interesa la asesoría de ${v.name}${student ? ' (soy estudiante)' : ''}.`
  return (
    <>
      <div className="qq__grid qq__grid--2">
        <Field id={`${uid}-visa`} label="Servicio">
          <select id={`${uid}-visa`} value={slug} onChange={(e) => setSlug(e.target.value)}>
            {options.map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="qq__field">
          <span className="qq__label">¿Eres estudiante?</span>
          <span className="qq__switch">
            <SquishSwitch
              checked={student}
              onChange={setStudent}
              ariaLabel="Soy estudiante con matrícula vigente"
              width={60}
              height={32}
              trackColor="#c3cfdc"
              trackOnColor="#2e4869"
              thumbColor="#ffffff"
              thumbOnColor="#ecba53"
            />
            <Swap k={String(student)}>{student ? 'Sí, con matrícula vigente' : 'No'}</Swap>
          </span>
        </div>
      </div>
      <Result
        label="Honorarios por solicitante"
        value={fee}
        srValue={`Honorarios ${fee} dólares`}
        badge={student ? '−50% estudiante' : null}
        note={v.name}
        noteKey={v.slug}
        wa={msg}
        to={slug === 'consulta' ? '/visas#consulta' : `/visas/${slug}`}
        toLabel="Ver requisitos"
      />
    </>
  )
}

function SegurosTab({ uid }) {
  const [days, setDays] = useState('15')
  const [people, setPeople] = useState('1')
  const total = estimateTotal(Number(days), Number(people))
  const msg = `¡Hola, Book&Travel! Quiero cotizar un seguro Schengen: ${days} días, ${people} ${people === '1' ? 'viajero' : 'viajeros'}.`
  return (
    <>
      <div className="qq__grid qq__grid--2">
        <Field id={`${uid}-days`} label="Días de viaje">
          <select id={`${uid}-days`} value={days} onChange={(e) => setDays(e.target.value)}>
            {range(90).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
        <Field id={`${uid}-trav`} label="Viajeros">
          <select id={`${uid}-trav`} value={people} onChange={(e) => setPeople(e.target.value)}>
            {range(9).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
      </div>
      <Result
        label="Estimado seguro Schengen"
        value={total}
        decimals={2}
        srValue={`Estimado ${formatUSD(total)}`}
        note={`${days} días × ${people} ${people === '1' ? 'viajero' : 'viajeros'} × $5.75`}
        noteKey={`${days}-${people}`}
        wa={msg}
        to="/seguros"
        toLabel="Ver coberturas"
      />
    </>
  )
}
