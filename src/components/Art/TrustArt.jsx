// Ilustraciones propias de la franja de confianza (Inicio).
// Escena pequeña dentro de un círculo; se mueve solo al pasar el cursor.
import './TrustArt.css'

const N = '#2e4869'
const Y = '#ecba53'
const L = '#dce7f3'
const W = '#fff'

const ART = {
  // Certificado con sello y cinta: agencia formal con RUC
  formal: (
    <>
      <rect x="18" y="20" width="44" height="40" rx="5" fill={W} stroke={N} strokeWidth="2.5" />
      <rect x="25" y="28" width="22" height="4" rx="2" fill={N} />
      <rect x="25" y="36" width="30" height="3" rx="1.5" fill={L} />
      <rect x="25" y="42" width="24" height="3" rx="1.5" fill={L} />
      <text x="25" y="54" fontSize="6.5" fontWeight="800" fill={N} fontFamily="Inter Variable, sans-serif">RUC</text>
      <g className="ta-pop">
        <path d="M52 58 l-3 10 4-2 3 3 1-9z M60 58 l3 10 -4-2 -3 3 -1-9z" fill={Y} />
        <circle cx="56" cy="54" r="9" fill={Y} stroke={N} strokeWidth="2.2" />
        <path d="M52.5 54 l2.5 2.5 4.5-5" stroke={N} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  // Fachada de la oficina con toldo y pin de ubicación
  oficina: (
    <>
      <rect x="16" y="34" width="48" height="30" rx="2" fill={W} stroke={N} strokeWidth="2.5" />
      <path d="M13 34 h54 l-4 -10 h-46z" fill={N} />
      <path d="M17 24 h8 l-2 10 h-8z M33 24 h8 l-1 10 h-8z M49 24 h8 l1 10 h-8z" fill={Y} />
      <rect x="22" y="42" width="15" height="11" rx="1.5" fill={L} stroke={N} strokeWidth="2" />
      <rect x="43" y="42" width="14" height="22" rx="1.5" fill={Y} stroke={N} strokeWidth="2" />
      <circle cx="53.5" cy="54" r="1.2" fill={N} />
      <g className="ta-bob">
        <path d="M40 4 a8 8 0 0 1 8 8 c0 6 -8 12 -8 12 s-8 -6 -8 -12 a8 8 0 0 1 8 -8z" fill={Y} stroke={N} strokeWidth="2.2" />
        <circle cx="40" cy="12" r="2.8" fill={N} />
      </g>
    </>
  ),
  // Factura con total y bolígrafo firmando el contrato
  factura: (
    <>
      <path d="M20 14 h34 v52 l-5 -3 -5 3 -5 -3 -5 3 -5 -3 -5 3 -4 -3z" fill={W} stroke={N} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="26" y="22" width="16" height="3.5" rx="1.75" fill={N} />
      <rect x="26" y="30" width="22" height="3" rx="1.5" fill={L} />
      <rect x="26" y="36" width="18" height="3" rx="1.5" fill={L} />
      <rect x="26" y="45" width="22" height="7" rx="2" fill={Y} />
      <g className="ta-sign">
        <path d="M66 26 l-20 28 -5 4 1.5 -6 20 -28z" fill={N} />
        <path d="M62.5 24 l5 3.5 2 -2.8 a2 2 0 0 0 -.5 -2.8 l-1.7 -1.2 a2 2 0 0 0 -2.8 .5z" fill={Y} />
      </g>
    </>
  ),
  // Asesora y viajero conversando, con globo de diálogo
  personal: (
    <>
      <circle cx="27" cy="34" r="8" fill={N} />
      <path d="M13 64 c0-11 6-18 14-18 s14 7 14 18z" fill={N} />
      <circle cx="53" cy="36" r="7.5" fill={Y} stroke={N} strokeWidth="2.2" />
      <path d="M40 64 c0-10 6-16 13-16 s13 6 13 16z" fill={Y} stroke={N} strokeWidth="2.2" />
      <g className="ta-bob">
        <path d="M34 8 h26 a5 5 0 0 1 5 5 v8 a5 5 0 0 1 -5 5 h-14 l-6 5 v-5 h-6 a5 5 0 0 1 -5 -5 v-8 a5 5 0 0 1 5 -5z" fill={W} stroke={N} strokeWidth="2.2" />
        <circle cx="40" cy="17" r="1.8" fill={N} />
        <circle cx="47" cy="17" r="1.8" fill={N} />
        <circle cx="54" cy="17" r="1.8" fill={Y} />
      </g>
    </>
  ),
}

export default function TrustArt({ name }) {
  return (
    <span className="ta" aria-hidden="true">
      <svg viewBox="0 0 80 72" width="80" height="72">
        <circle cx="40" cy="40" r="32" fill="#eef3f9" />
        {ART[name]}
      </svg>
    </span>
  )
}
