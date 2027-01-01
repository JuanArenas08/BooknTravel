// Ilustraciones propias de los valores de Book&Travel (Nosotros).
// Cada una tiene una animación suave que solo corre mientras se ve y se apaga con prefers-reduced-motion.
import AnimatedScene from './AnimatedScene.jsx'
import './ValueArt.css'

const N = '#003c6a'
const Y = '#f6b63c'
const L = '#dce7f3'
const S = '#f2c9a8'

const ART = {
  Confianza: () => (
    <>
      <circle cx="80" cy="62" r="44" fill={L} />
      <g className="va-shake">
        <path d="M14 70 L52 56 L60 76 L22 92 Z" fill={N} />
        <path d="M146 70 L108 56 L100 76 L138 92 Z" fill={Y} />
        <path d="M54 58 C66 50 78 50 88 56 L104 56 C110 58 110 66 104 68 L96 68 L104 76 C108 82 102 88 96 84 L84 78 C74 84 64 82 58 76 Z" fill={S} stroke="#c99a76" strokeWidth="1.5" />
        <path d="M84 60 L98 74 M78 64 L92 78 M72 68 L84 80" stroke="#c99a76" strokeWidth="2" strokeLinecap="round" />
        <path d="M108 58 C98 48 84 46 72 52 C66 55 68 62 75 61 L86 58 L94 62 C100 64 104 62 108 58Z" fill="#e3ae86" stroke="#b9875f" strokeWidth="1.5" />
      </g>
      <g className="va-spark">
        <path d="M80 14 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill={Y} />
      </g>
    </>
  ),
  Transparencia: () => (
    <>
      <rect x="40" y="14" width="74" height="94" rx="8" fill="#fff" stroke={N} strokeWidth="3" />
      {[30, 44, 58, 72].map((y, i) => (
        <rect key={y} x="52" y={y} width={i === 3 ? 30 : 50} height="6" rx="3" fill={i === 0 ? Y : L} />
      ))}
      <rect x="52" y="88" width="24" height="8" rx="3" fill={N} />
      <g className="va-scan">
        <circle cx="96" cy="66" r="20" fill="rgba(220,231,243,.55)" stroke={N} strokeWidth="5" />
        <path d="M110 80 L128 98" stroke={N} strokeWidth="9" strokeLinecap="round" />
        <path d="M86 58 a12 12 0 0 1 10 -6" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </>
  ),
  Profesionalismo: () => (
    <>
      <ellipse cx="80" cy="108" rx="50" ry="6" fill={N} opacity=".1" />
      <path d="M62 34 V24 a6 6 0 0 1 6 -6 h24 a6 6 0 0 1 6 6 v10" fill="none" stroke={N} strokeWidth="5" />
      <rect x="28" y="34" width="104" height="70" rx="10" fill={N} />
      <rect x="28" y="56" width="104" height="6" fill="#002d50" />
      <rect x="70" y="50" width="20" height="18" rx="4" fill={Y} />
      <g className="va-tag">
        <path d="M124 40 L146 50 L140 70 L118 60 Z" fill="#fff" stroke={N} strokeWidth="2.5" />
        <circle cx="128" cy="49" r="2.5" fill={N} />
        <rect x="124" y="56" width="14" height="3" rx="1.5" fill={Y} transform="rotate(22 131 57)" />
      </g>
      <g className="va-spark">
        <path d="M30 18 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill={Y} />
      </g>
    </>
  ),
  Compromiso: () => (
    <>
      <rect x="38" y="16" width="84" height="94" rx="10" fill="#fff" stroke={N} strokeWidth="3" />
      <rect x="62" y="8" width="36" height="16" rx="6" fill={N} />
      {[40, 62, 84].map((y, i) => (
        <g key={y}>
          <rect x="52" y={y - 8} width="16" height="16" rx="4" fill={L} />
          <path d={`M55 ${y} l4 4 l8 -9`} fill="none" stroke={i === 2 ? Y : N} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className={`va-check va-check--${i}`} />
          <rect x="76" y={y - 3} width={i === 1 ? 26 : 34} height="6" rx="3" fill={L} />
        </g>
      ))}
    </>
  ),
  'Empatía': () => (
    <>
      <path d="M18 26 h70 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-46 l-14 12 v-12 h-10 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z" fill={L} />
      <rect x="30" y="42" width="44" height="6" rx="3" fill="#fff" />
      <rect x="30" y="54" width="30" height="6" rx="3" fill="#fff" />
      <path d="M72 50 h66 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-10 v12 l-14 -12 h-42 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10z" fill={N} />
      <g className="va-beat">
        <path d="M105 86 C92 78 90 70 95 66 C99 63 103 65 105 68 C107 65 111 63 115 66 C120 70 118 78 105 86Z" fill={Y} />
      </g>
    </>
  ),
  'Pasión por viajar': () => (
    <>
      <circle cx="80" cy="62" r="40" fill={L} />
      <circle cx="80" cy="62" r="40" fill="none" stroke={N} strokeWidth="3" />
      <ellipse cx="80" cy="62" rx="16" ry="40" fill="none" stroke={N} strokeWidth="2" opacity=".5" />
      <path d="M40 62 H120 M46 42 H114 M46 82 H114" stroke={N} strokeWidth="2" opacity=".5" />
      <path d="M58 40 c8 -4 16 2 20 8 c4 6 -2 10 -8 12 c-6 2 -6 10 -12 10 c-6 0 -8 -8 -6 -14z M90 70 c6 -4 14 -2 16 4 c2 6 -4 12 -10 12 c-6 0 -10 -10 -6 -16z" fill="#7fb07a" />
      <ellipse cx="80" cy="62" rx="62" ry="22" fill="none" stroke={Y} strokeWidth="2.5" strokeDasharray="4 6" transform="rotate(-18 80 62)" />
      <g className="va-orbit">
        <g transform="translate(140 46) rotate(-30)">
          <path d="M-12 0 L10 -2 C14 -2 16 0 16 1 C16 2 14 4 10 3 L-12 2Z M0 -1 L-6 -10 L-2 -10 L6 -1Z M0 2 L-6 11 L-2 11 L6 2Z" fill={N} />
        </g>
      </g>
    </>
  ),
}

export default function ValueArt({ name }) {
  const Body = ART[name]
  if (!Body) return null
  return (
    <AnimatedScene viewBox="0 0 160 120" className="va">
      <Body />
    </AnimatedScene>
  )
}
