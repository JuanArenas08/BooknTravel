import AnimatedScene from './AnimatedScene.jsx'
import './SplitTicket.css'

const DEEP = 'var(--blue-900)'
const YELLOW = 'var(--yellow)'
const AMBER = 'var(--yellow-600)'
const SKY = '#d5e2ef'
const PAPER = 'var(--white)'

/** Pase cuyo talón se desprende: lo que se paga aparte de la asesoría. */
export default function SplitTicket() {
  return (
    <AnimatedScene viewBox="18 0 232 150" className="split-ticket">
      <rect x="18" y="8" width="224" height="134" rx="67" fill={SKY} />
      <g transform="rotate(-6 130 75)">
        <path d="M34 38h112v9a7 7 0 000 14v28a7 7 0 000 14v9H34a9 9 0 01-9-9V47a9 9 0 019-9z" fill={DEEP} />
        <circle cx="56" cy="64" r="13" fill={YELLOW} />
        <path d="M50 64l4.5 4.5 8-9" fill="none" stroke={DEEP} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 59h42M78 70h26M43 93h77" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
        <g className="split-ticket__stub">
          <path d="M152 38h50a9 9 0 019 9v56a9 9 0 01-9 9h-50v-9a7 7 0 000-14V61a7 7 0 000-14z" fill={YELLOW} />
          <circle cx="183" cy="75" r="18" fill={AMBER} />
          <text x="183" y="84" textAnchor="middle" fontSize="25" fontWeight="800" fill={DEEP}>$</text>
        </g>
      </g>
    </AnimatedScene>
  )
}
