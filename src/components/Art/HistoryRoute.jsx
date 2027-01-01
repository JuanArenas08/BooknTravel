// "Nuestra historia" como ruta de vuelo: tres paradas con ilustración propia.
// El avión recorre la ruta una vez al entrar en pantalla (se omite con movimiento reducido).
import { useEffect, useRef } from 'react'
import useInView from '../../hooks/useInView.js'
import AnimatedScene from './AnimatedScene.jsx'
import './HistoryRoute.css'

const N = '#003c6a'
const Y = '#f6b63c'
const L = '#d9e2e9'
const W = '#fff'

const ART = {
  // Inicio en turismo: birrete, diploma y maleta
  inicio: (
    <>
      <rect x="20" y="58" width="44" height="32" rx="6" fill={N} />
      <path d="M33 58v-6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6" fill="none" stroke={N} strokeWidth="4" />
      <rect x="20" y="70" width="44" height="5" fill="#002d50" />
      <rect x="37" y="66" width="10" height="13" rx="2" fill={Y} />
      <rect x="70" y="52" width="40" height="30" rx="4" fill={W} stroke={N} strokeWidth="3" transform="rotate(8 90 67)" />
      <path d="M78 62h22M78 69h16" stroke={L} strokeWidth="4" strokeLinecap="round" transform="rotate(8 90 67)" />
      <circle cx="101" cy="78" r="6" fill={Y} transform="rotate(8 90 67)" />
      <g className="hr-float">
        <path d="M60 22 L92 34 L60 46 L28 34 Z" fill={N} />
        <path d="M44 40v10c4 4 10 5 16 5s12-1 16-5V40" fill="#33638c" />
        <path d="M86 36v14" stroke={Y} strokeWidth="3" strokeLinecap="round" />
        <circle cx="86" cy="52" r="3.5" fill={Y} />
      </g>
    </>
  ),
  // Apertura de la agencia: fachada con cinta inaugural
  apertura: (
    <>
      <rect x="22" y="40" width="76" height="52" rx="3" fill={W} stroke={N} strokeWidth="3" />
      <path d="M17 40h86l-6-16H23z" fill={N} />
      <path d="M25 24h12l-3 16H22zM48 24h12l-1 16H47zM71 24h12l1 16H72z" fill={Y} />
      <rect x="30" y="50" width="24" height="18" rx="2" fill={L} stroke={N} strokeWidth="2.5" />
      <rect x="64" y="50" width="24" height="42" rx="2" fill={Y} stroke={N} strokeWidth="2.5" />
      <text x="35" y="62" fontSize="9" fontWeight="800" fill={N} fontFamily="Inter Variable, sans-serif">B&amp;T</text>
      <g className="hr-ribbon">
        <path d="M14 70 C40 64 80 64 106 70" fill="none" stroke="#e05a4f" strokeWidth="5" strokeLinecap="round" />
        <path d="M60 66 l-9 -8 v16z M60 66 l9 -8 v16z" fill="#e05a4f" />
        <circle cx="60" cy="66" r="3.5" fill="#b8433a" />
      </g>
    </>
  ),
  // Hoy: mapa de Ecuador con pin en Guayaquil y atención por videollamada
  hoy: (
    <>
      <path d="M36 26 C48 18 64 20 72 28 C80 34 78 46 72 54 C68 62 70 72 62 80 C54 88 40 86 34 76 C28 66 22 58 24 46 C26 36 28 32 36 26 Z" fill={L} stroke={N} strokeWidth="3" />
      <g className="hr-float">
        <path d="M44 40 a9 9 0 0 1 9 9 c0 7 -9 14 -9 14 s-9 -7 -9 -14 a9 9 0 0 1 9 -9z" fill={Y} stroke={N} strokeWidth="2.5" />
        <circle cx="44" cy="49" r="3" fill={N} />
      </g>
      <rect x="66" y="48" width="44" height="30" rx="4" fill={N} />
      <rect x="70" y="52" width="36" height="22" rx="2" fill={W} />
      <circle cx="88" cy="60" r="4.5" fill={Y} />
      <path d="M80 72c1.5-4 4.5-6 8-6s6.5 2 8 6" fill={Y} />
      <path d="M60 82h56" stroke={N} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
}

// Centros de columna en la escala 0–1000 del SVG
const PATH = 'M167 92 C 260 10, 410 10, 500 92 S 740 174, 833 92'

export default function HistoryRoute({ stops }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const motionRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!reduce) motionRef.current?.beginElement?.()
  }, [inView])

  return (
    <div className={`hr ${inView ? 'is-in' : ''}`} ref={ref}>
      <svg className="hr__route" viewBox="0 0 1000 184" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <path d={PATH} fill="none" stroke="#bfceda" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
        <path className="hr__trail" d={PATH} pathLength="1" fill="none" stroke={Y} strokeWidth="4" strokeLinecap="round" />
        {[167, 500, 833].map((x) => (
          <g key={x}>
            <circle cx={x} cy="92" r="16" fill={W} stroke={N} strokeWidth="3" />
            <circle cx={x} cy="92" r="6" fill={Y} />
          </g>
        ))}
        <g className="hr__plane">
          <path d="M14 0 L-10 -10 L-6 0 L-10 10 Z M-2 0 L-12 -16 L-6 -16 L6 0 L-6 16 L-12 16 Z" fill={N} />
          <animateMotion ref={motionRef} dur="2.4s" begin="indefinite" fill="freeze" rotate="auto" path={PATH} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.2 1" />
        </g>
      </svg>

      <ol className="hr__stops">
        {stops.map((s, i) => (
          <li key={s.when} className="hr__stop" style={{ '--i': i }}>
            <div className="hr__art" aria-hidden="true">
              <AnimatedScene viewBox="0 0 120 100">
                <circle cx="60" cy="56" r="44" fill="#eef3f9" />
                {ART[s.art]}
              </AnimatedScene>
            </div>
            <div className="hr__ticket">
              <span className="hr__when">{s.when}</span>
              <h3>{s.title}</h3>
              <p>{s.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
