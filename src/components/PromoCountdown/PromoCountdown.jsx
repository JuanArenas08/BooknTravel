import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Timer } from '@phosphor-icons/react'
import Counter from '../reactbits/Counter/Counter.jsx'
import { PROMO } from '../../data/site.js'
import './PromoCountdown.css'

const parts = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

/**
 * Cuenta regresiva de promoción (Counter de React Bits). Solo aparece si la agencia
 * configura PROMO en data/site.js y la fecha aún no pasó. Nunca muestra ofertas inventadas.
 */
export default function PromoCountdown() {
  const end = PROMO ? new Date(PROMO.endsAt).getTime() : 0
  const [left, setLeft] = useState(() => end - Date.now())
  useEffect(() => {
    if (!end) return
    const t = setInterval(() => setLeft(end - Date.now()), 1000)
    return () => clearInterval(t)
  }, [end])
  if (!PROMO || left <= 0) return null
  const { d, h, m, s } = parts(left)
  return (
    <Link to={PROMO.to} className="promo">
      <span className="promo__head">
        <Timer size={22} weight="duotone" aria-hidden="true" />
        <span>
          <strong>{PROMO.title}</strong>
          <small>{PROMO.text}</small>
        </span>
      </span>
      <span className="promo__clock" aria-label={`Quedan ${d} días, ${h} horas y ${m} minutos`}>
        {[
          [d, 'días'],
          [h, 'h'],
          [m, 'min'],
          [s, 's'],
        ].map(([v, u]) => (
          <span key={u} className="promo__unit" aria-hidden="true">
            <Counter value={v} minDigits={2} fontSize={28} fontWeight={700} textColor="#ecba53" />
            <small>{u}</small>
          </span>
        ))}
      </span>
    </Link>
  )
}
