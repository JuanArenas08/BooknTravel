import { useReducedMotion } from 'motion/react'
import AnimatedScene from './AnimatedScene.jsx'
import './TransferRoute.css'

const LOOP = 'M150 70 H530 A50 50 0 0 1 530 170 H150 A50 50 0 0 1 150 70 Z'

// 17 trazos por recta y 7 por curva: al avanzar uno completo, el dibujo se repite sin salto.
const DASH = 380 / 17

/** Mitad de la línea central (recta y curva). La otra mitad es la misma, girada 180°. */
function LaneHalf() {
  return (
    <g fill="none" stroke="#fff" strokeWidth="2.5">
      <svg x="150" y="60" width="380" height="20" viewBox="150 60 380 20">
        <path className="tr__dash" d={`M${150 - DASH} 70H530`} strokeDasharray={`${DASH * 10 / 22} ${DASH * 12 / 22}`} />
      </svg>
      <svg x="530" y="60" width="60" height="120" viewBox="530 60 60 120">
        <circle className="tr__bend" cx="530" cy="120" r="50" pathLength="308" strokeDasharray="10 12" transform="rotate(-90 530 120)" />
      </svg>
    </g>
  )
}

/** Recorrido del traslado: casa → aeropuerto (ida) y aeropuerto → casa (regreso). */
export default function TransferRoute({ city = 'Guayaquil' }) {
  const reduce = useReducedMotion()
  return (
    <div className="tr" role="img" aria-label={`Recorrido del traslado desde ${city}: de tu casa al aeropuerto de Guayaquil y regreso a tu casa`}>
      <AnimatedScene viewBox="0 0 680 240">
        {/* carretera */}
        <path d={LOOP} fill="none" stroke="#dfe6ef" strokeWidth="30" strokeLinejoin="round" />
        <LaneHalf />
        <g transform="rotate(180 340 120)"><LaneHalf /></g>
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
          <ellipse cx="40" cy="80" rx="44" ry="6" fill="#003c6a" opacity=".08" />
          <rect x="8" y="34" width="64" height="44" rx="4" fill="#fff" stroke="#003c6a" strokeWidth="3" />
          <path d="M0 38 L40 4 L80 38" fill="#f6b63c" stroke="#003c6a" strokeWidth="3" strokeLinejoin="round" />
          <rect x="32" y="52" width="16" height="26" rx="2" fill="#003c6a" />
          <rect x="15" y="46" width="12" height="12" rx="2" fill="#bcd3ea" />
          <rect x="53" y="46" width="12" height="12" rx="2" fill="#bcd3ea" />
          <rect x="56" y="10" width="8" height="18" fill="#003c6a" />
        </g>

        {/* aeropuerto GYE */}
        <g transform="translate(590 60)">
          <ellipse cx="44" cy="124" rx="50" ry="6" fill="#003c6a" opacity=".08" />
          <rect x="54" y="8" width="16" height="70" rx="3" fill="#003c6a" />
          <rect x="46" y="0" width="32" height="18" rx="5" fill="#4d7797" stroke="#003c6a" strokeWidth="3" />
          <path d="M0 120 V70 Q44 46 88 70 V120 Z" fill="#fff" stroke="#003c6a" strokeWidth="3" strokeLinejoin="round" />
          {[10, 28, 46, 64].map((x) => (
            <rect key={x} x={x} y="78" width="12" height="16" rx="2" fill="#bcd3ea" />
          ))}
          <rect x="34" y="100" width="20" height="20" fill="#003c6a" />
          <text x="44" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#003c6a" fontFamily="Inter Variable, sans-serif">GYE</text>
        </g>

        {/* avión: despega cuando el auto llega a la salida y aterriza para el regreso */}
        <g className={reduce ? 'tr__plane tr__plane--still' : 'tr__plane'}>
          <path d="M0 0 L26 -3 C32 -4 36 -1 36 1 C36 3 32 5 26 4 L0 2 Z M12 -2 L4 -12 L9 -12 L20 -2 Z M12 3 L4 13 L9 13 L20 3 Z M2 0 L-3 -6 L1 -6 L6 0 Z" fill="#003c6a" />
        </g>

        {/* auto (vista desde arriba) */}
        <g className="tr__car">
          <rect x="-16" y="-9" width="32" height="18" rx="6" fill="#f6b63c" stroke="#a67a1e" strokeWidth="1.5" />
          <rect x="-4" y="-7" width="9" height="14" rx="2" fill="#003c6a" opacity=".85" />
          <rect x="-13" y="-6" width="5" height="12" rx="2" fill="#003c6a" opacity=".55" />
          <circle cx="15" cy="-5" r="1.6" fill="#fff" />
          <circle cx="15" cy="5" r="1.6" fill="#fff" />
        </g>
      </AnimatedScene>

      <span className="tr__label tr__label--tl">Tu casa</span>
      <span className="tr__label tr__label--tr">Salida GYE</span>
      <span className="tr__label tr__label--br">Llegada GYE</span>
      <span className="tr__label tr__label--bl">Tu casa</span>
      <span className="tr__lane tr__lane--top">Ida</span>
      <span className="tr__lane tr__lane--bottom">Regreso</span>
    </div>
  )
}
