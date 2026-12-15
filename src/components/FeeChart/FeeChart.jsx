import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChatsCircle, GraduationCap } from '../Icons/index.jsx'
import Flag, { VISA_FLAG } from '../Art/Flags.jsx'
import useInView from '../../hooks/useInView.js'
import './FeeChart.css'

/** Número que sube de 0 al valor cuando `run` pasa a true. */
function Count({ to, run, delay = 0 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setV(to)
      return
    }
    let raf
    const start = performance.now() + delay
    const tick = (now) => {
      const k = Math.min(1, Math.max(0, (now - start) / 900))
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to, delay])
  return v
}

/**
 * Tarifas como barras comparadas: general (azul) y estudiante (amarillo) sobre
 * una escala en dólares. Antes de entrar en pantalla muestra un esqueleto de carga.
 */
export default function FeeChart({ rows }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const top = Math.max(...rows.map((r) => r.general))
  const max = Math.ceil(top / 50) * 50
  const ticks = Array.from({ length: max / 50 + 1 }, (_, i) => i * 50)
  const pct = (v) => `${(v / max) * 100}%`

  return (
    <figure className={`fc ${inView ? 'is-in' : 'is-loading'}`} ref={ref} aria-labelledby="fc-cap">
      <figcaption className="fc__head">
        <span id="fc-cap" className="fc__title">
          Precio por solicitante
        </span>
        <span className="fc__legend" aria-hidden="true">
          <span className="fc__key fc__key--gen">General</span>
          <span className="fc__key fc__key--stu">
            <GraduationCap size={16} /> Estudiante
          </span>
        </span>
      </figcaption>

      <div className="fc__plot">
        <div className="fc__grid" aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} style={{ left: pct(t) }}>
              <em>${t}</em>
            </span>
          ))}
        </div>

        <ul className="fc__rows">
          {rows.map((r, i) => {
            const label = r.slug === 'consulta' ? r.name : <Link to={`/visas/${r.slug}`}>{r.name}</Link>
            const d = i * 110
            return (
              <li key={r.slug} className="fc__row" style={{ '--d': `${d}ms` }}>
                <div className="fc__name">
                  {VISA_FLAG[r.slug] ? (
                    <Flag code={VISA_FLAG[r.slug]} width={30} className="fc__flag" />
                  ) : (
                    <span className="fc__icon">
                      <ChatsCircle size={18} />
                    </span>
                  )}
                  {label}
                  <span className="fc__save">Ahorras ${r.general - r.student}</span>
                </div>
                <div className="fc__bar fc__bar--gen">
                  <span className="fc__track">
                    <span className="fc__fill" style={{ width: pct(r.general) }} />
                  </span>
                  <span className="fc__val tabular">
                    <span className="sr-only">General: </span>$<Count to={r.general} run={inView} delay={d} />
                  </span>
                </div>
                <div className="fc__bar fc__bar--stu">
                  <span className="fc__track">
                    <span className="fc__fill" style={{ width: pct(r.student) }} />
                  </span>
                  <span className="fc__val tabular">
                    <span className="sr-only">Estudiante: </span>$<Count to={r.student} run={inView} delay={d + 140} />
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="fc__foot">Valores en dólares, sin tasas consulares. Estudiante: 50% con matrícula vigente.</p>
    </figure>
  )
}
