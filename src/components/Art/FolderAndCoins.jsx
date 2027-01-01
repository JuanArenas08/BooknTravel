import AnimatedScene from './AnimatedScene.jsx'
import './FolderAndCoins.css'

const DEEP = 'var(--blue-900)'
const YELLOW = 'var(--yellow)'
const AMBER = 'var(--yellow-600)'
const PAPER = 'var(--white)'

/** La carpeta de la asesoría, lista, y al lado las monedas de lo que se paga aparte. */
export default function FolderAndCoins() {
  return (
    <AnimatedScene viewBox="18 0 232 150" className="folder-coins">
      <rect x="18" y="8" width="224" height="134" rx="67" fill="#d5e2ef" />
      <path d="M48 42a8 8 0 018-8h26l10 11h46a8 8 0 018 8v20H48z" fill="#4d7797" />
      <rect x="57" y="40" width="80" height="60" rx="4" fill={PAPER} />
      <path d="M67 51h42" stroke="#99b1c3" strokeWidth="4" strokeLinecap="round" />
      <path d="M44 60h106a7 7 0 017 8l-6 44a8 8 0 01-8 7H51a8 8 0 01-8-7l-6-44a7 7 0 017-8z" fill={DEEP} />
      <circle cx="97" cy="89" r="17" fill={YELLOW} />
      <path d="M89 89l6 6 11-12" fill="none" stroke={DEEP} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1].map(i => (
        <g key={i} className="folder-coins__coin" style={{ '--coin': i }}>
          <rect x="171" y={107 - i * 12} width="48" height="12" rx="6" fill={i ? YELLOW : AMBER} stroke={DEEP} strokeWidth="2.5" />
        </g>
      ))}
      <g className="folder-coins__coin" style={{ '--coin': 2 }}>
        <circle cx="195" cy="70" r="23" fill={YELLOW} stroke={DEEP} strokeWidth="2.5" />
        <circle cx="195" cy="70" r="16.5" fill={AMBER} />
        <text x="195" y="78.5" textAnchor="middle" fontSize="24" fontWeight="800" fill={DEEP}>$</text>
      </g>
    </AnimatedScene>
  )
}
