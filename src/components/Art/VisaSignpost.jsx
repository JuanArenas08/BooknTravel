import AnimatedScene from './AnimatedScene.jsx'
import './VisaSignpost.css'

const NAVY = 'var(--blue)'
const DEEP = 'var(--blue-900)'
const YELLOW = 'var(--yellow)'
const AMBER = 'var(--yellow-600)'
const PAPER = 'var(--white)'
const GREEN = '#006a56'

// Cada tabla apunta a un lado distinto: [texto, color, color del texto, altura, sentido]
const BOARDS = [
  ['EE. UU.', NAVY, PAPER, 42, 1],
  ['SCHENGEN', PAPER, DEEP, 82, -1],
  ['ALEMANIA', GREEN, PAPER, 122, 1],
]

function Board({ text, fill, ink, y, side, order }) {
  return (
    <g className="visa-signpost__board" style={{ '--board': order, '--tilt': `${side * 26}deg`, '--pivot': `120px ${y + 15}px` }}>
      <g className="visa-signpost__plank">
        <path d="M70 0h86l18 15-18 15H70a5 5 0 01-5-5V5a5 5 0 015-5z" fill={fill}
          transform={side > 0 ? `translate(0 ${y})` : `translate(240 ${y}) scale(-1 1)`} />
        <text x={120 - side * 4} y={y + 20} textAnchor="middle" fontSize="14" fontWeight="750" fill={ink}>{text}</text>
      </g>
    </g>
  )
}

function Suitcase() {
  return (
    <>
      <path d="M163 166v-9a4 4 0 014-4h16a4 4 0 014 4v9" fill="none" stroke={DEEP} strokeWidth="4.5" />
      <rect x="146" y="164" width="58" height="42" rx="7" fill={NAVY} />
      <path d="M158 164v42M192 164v42" stroke={PAPER} strokeWidth="4.5" />
    </>
  )
}

/** Poste con rumbos distintos: la duda de quien no sabe qué trámite necesita. */
export default function VisaSignpost() {
  return (
    <AnimatedScene viewBox="18 12 204 204" className="visa-signpost">
      <circle cx="120" cy="114" r="94" fill={YELLOW} />
      <path d="M46 172a94 94 0 00148 0z" fill={AMBER} opacity=".55" />
      <rect x="114" y="26" width="12" height="176" rx="6" fill={DEEP} />
      {BOARDS.map(([text, fill, ink, y, side], order) => (
        <Board key={text} text={text} fill={fill} ink={ink} y={y} side={side} order={order} />
      ))}
      <Suitcase />
    </AnimatedScene>
  )
}
