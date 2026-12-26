import { useEffect, useState } from 'react'
import { LOW_POWER } from '../../lib/perf.js'
import './TransferRoute.css'

const LOOP = 'M150 70 H530 A50 50 0 0 1 530 170 H150 A50 50 0 0 1 150 70 Z'
const DUR = '9s'

function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduce(mq.matches)
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

/** Recorrido del traslado: casa → aeropuerto (ida) y aeropuerto → casa (regreso). */
export default function TransferRoute() {
  // En equipos modestos queda quieto, como con movimiento reducido
  const reduce = useReducedMotion() || LOW_POWER
  return (
    <div className="tr" role="img" aria-label="Recorrido del traslado: de tu casa a la salida en el aeropuerto de Guayaquil y, al volver, de la llegada a tu casa">
      <svg viewBox="0 0 680 240" className="tr__svg" aria-hidden="true">
        {/* carretera */}
        <path d={LOOP} fill="none" stroke="#dfe6ef" strokeWidth="30" strokeLinejoin="round" />
        <path d={LOOP} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="10 12" className={reduce ? '' : 'tr__dash'} />
        {/* césped central con árboles */}
        <rect x="150" y="92" width="380" height="56" rx="28" fill="#eef4e8" />
        {[200, 270, 410, 480].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i % 2 ? 126 : 118})`}>
            <rect x="-2" y="0" width="4" height="10" fill="#8a6a44" />
            <circle r="10" cy="-4" fill={i % 2 ? '#7fb07a' : '#5e9b63'} />
          </g>
        ))}
        {/* flechas de sentido */}
        {[260, 420].map((x) => (
          <path key={x} d={`M${x} 64 l8 6 l-8 6`} fill="none" stroke="#9fb0c4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {[420, 260].map((x) => (
          <path key={x} d={`M${x} 164 l-8 6 l8 6`} fill="none" stroke="#9fb0c4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        ))}

        {/* casa */}
        <g transform="translate(18 82)">
          <ellipse cx="40" cy="80" rx="44" ry="6" fill="#1a2b40" opacity=".08" />
          <rect x="8" y="34" width="64" height="44" rx="4" fill="#fff" stroke="#2e4869" strokeWidth="3" />
          <path d="M0 38 L40 4 L80 38" fill="#ecba53" stroke="#2e4869" strokeWidth="3" strokeLinejoin="round" />
          <rect x="32" y="52" width="16" height="26" rx="2" fill="#2e4869" />
          <rect x="15" y="46" width="12" height="12" rx="2" fill="#bcd3ea" />
          <rect x="53" y="46" width="12" height="12" rx="2" fill="#bcd3ea" />
          <rect x="56" y="10" width="8" height="18" fill="#2e4869" />
        </g>

        {/* aeropuerto GYE */}
        <g transform="translate(590 60)">
          <ellipse cx="44" cy="124" rx="50" ry="6" fill="#1a2b40" opacity=".08" />
          <rect x="54" y="8" width="16" height="70" rx="3" fill="#2e4869" />
          <rect x="46" y="0" width="32" height="18" rx="5" fill="#5b7fa8" stroke="#2e4869" strokeWidth="3" />
          <path d="M0 120 V70 Q44 46 88 70 V120 Z" fill="#fff" stroke="#2e4869" strokeWidth="3" strokeLinejoin="round" />
          {[10, 28, 46, 64].map((x) => (
            <rect key={x} x={x} y="78" width="12" height="16" rx="2" fill="#bcd3ea" />
          ))}
          <rect x="34" y="100" width="20" height="20" fill="#2e4869" />
          <text x="44" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2e4869" fontFamily="Inter Variable, sans-serif">GYE</text>
        </g>

        {/* avión: despega cuando el auto llega a la salida y aterriza para el regreso */}
        <g className={reduce ? 'tr__plane tr__plane--still' : 'tr__plane'}>
          <path d="M0 0 L26 -3 C32 -4 36 -1 36 1 C36 3 32 5 26 4 L0 2 Z M12 -2 L4 -12 L9 -12 L20 -2 Z M12 3 L4 13 L9 13 L20 3 Z M2 0 L-3 -6 L1 -6 L6 0 Z" fill="#2e4869" />
        </g>

        {/* auto (vista desde arriba) */}
        <g>
          {!reduce && (
            <animateMotion dur={DUR} repeatCount="indefinite" rotate="auto">
              <mpath href="#tr-loop" />
            </animateMotion>
          )}
          <g transform={reduce ? 'translate(220 70)' : undefined}>
            <rect x="-16" y="-9" width="32" height="18" rx="6" fill="#ecba53" stroke="#a67a1e" strokeWidth="1.5" />
            <rect x="-4" y="-7" width="9" height="14" rx="2" fill="#2e4869" opacity=".85" />
            <rect x="-13" y="-6" width="5" height="12" rx="2" fill="#2e4869" opacity=".55" />
            <circle cx="15" cy="-5" r="1.6" fill="#fff" />
            <circle cx="15" cy="5" r="1.6" fill="#fff" />
          </g>
        </g>
        <path id="tr-loop" d={LOOP} fill="none" />
      </svg>

      <span className="tr__label tr__label--tl">Tu casa</span>
      <span className="tr__label tr__label--tr">Salida GYE</span>
      <span className="tr__label tr__label--br">Llegada GYE</span>
      <span className="tr__label tr__label--bl">Tu casa</span>
      <span className="tr__lane tr__lane--top">Ida</span>
      <span className="tr__lane tr__lane--bottom">Regreso</span>
    </div>
  )
}
