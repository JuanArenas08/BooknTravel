import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ChatsCircle } from '@phosphor-icons/react'
import Flag, { VISA_FLAG } from '../Art/Flags.jsx'
import './FeeChart.css'

const ease = [0.16, 1, 0.3, 1]

/** Tarifas como barras: general (azul) y estudiante (amarillo), escaladas al valor más alto. */
export default function FeeChart({ rows }) {
  const reduce = useReducedMotion()
  const max = Math.max(...rows.map((r) => r.general))
  return (
    <div className="fc">
      <div className="fc__legend" aria-hidden="true">
        <span className="fc__key fc__key--gen">General</span>
        <span className="fc__key fc__key--stu">Estudiante</span>
      </div>
      <ul className="fc__rows">
        {rows.map((r, i) => {
          const label = r.slug === 'consulta' ? r.name : <Link to={`/visas/${r.slug}`}>{r.name}</Link>
          return (
            <li key={r.slug} className="fc__row">
              <div className="fc__name">
                {VISA_FLAG[r.slug] ? (
                  <Flag code={VISA_FLAG[r.slug]} width={28} className="fc__flag" />
                ) : (
                  <span className="fc__icon">
                    <ChatsCircle size={18} weight="fill" aria-hidden="true" />
                  </span>
                )}
                {label}
              </div>
              {[
                ['gen', r.general, 'General'],
                ['stu', r.student, 'Estudiante'],
              ].map(([k, val, t]) => (
                <div key={k} className={`fc__bar fc__bar--${k}`}>
                  <span className="fc__track">
                    <motion.span
                      className="fc__fill"
                      style={{ width: `${(val / max) * 100}%` }}
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.9, delay: i * 0.08 + (k === 'stu' ? 0.12 : 0), ease }}
                    />
                  </span>
                  <span className="fc__val tabular">
                    <span className="sr-only">{t}: </span>${val}
                  </span>
                </div>
              ))}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
