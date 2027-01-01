import AnimatedScene from './AnimatedScene.jsx'
import './InsuredLuggage.css'

const NAVY = '#003c6a'
const DEEP = '#002d50'
const YELLOW = '#f6b63c'
const AMBER = '#eeab2c'
const MINT = '#c9e8dc'
const GREEN = '#006a56'
const RAIN = '#4d7797'
const PAPER = '#fff'

const DROPS = [[34, 14], [72, 2], [142, 0], [182, 16]]

function Rain() {
  return DROPS.map(([x, y], i) => (
    <path key={x} className="insured-luggage__drop" style={{ '--drop': i }} fill={RAIN}
      d={`M${x} ${y}c5 7 7 10 7 14a7 7 0 01-14 0c0-4 2-7 7-14z`} />
  ))
}

function Suitcase() {
  return (
    <>
      <path d="M84 108V94a6 6 0 016-6h28a6 6 0 016 6v14" fill="none" stroke={DEEP} strokeWidth="6" />
      <rect x="56" y="106" width="96" height="70" rx="11" fill={NAVY} />
      <path d="M74 106v70M134 106v70" stroke={YELLOW} strokeWidth="7" />
      <circle cx="104" cy="141" r="19" fill={PAPER} />
      <path d="M104 131v20M94 141h20" stroke={GREEN} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M70 178v5M138 178v5" stroke={DEEP} strokeWidth="9" strokeLinecap="round" />
    </>
  )
}

function Umbrella() {
  return (
    <g className="insured-luggage__umbrella">
      <g className="insured-luggage__canopy">
        <path d="M158 74v92c0 15 20 15 20 1" fill="none" stroke={DEEP} strokeWidth="5" strokeLinecap="round" transform="translate(-4 0)" />
        <path d="M20 78a84 62 0 01168 0c-8-10-20-10-28 0-8-10-20-10-28 0-8-10-48-10-56 0-8-10-20-10-28 0-8-10-20-10-28 0z" fill={YELLOW} />
        <path d="M104 16c-18 12-28 34-28 62 8-10 48-10 56 0 0-28-10-50-28-62z" fill={AMBER} />
        <path d="M104 16V8" stroke={DEEP} strokeWidth="5" strokeLinecap="round" />
      </g>
    </g>
  )
}

/** Maleta protegida de la lluvia por un paraguas: la idea del seguro de viaje. */
export default function InsuredLuggage() {
  return (
    <AnimatedScene viewBox="6 0 196 194" className="insured-luggage">
      <circle cx="104" cy="100" r="92" fill={MINT} />
      <Rain />
      <Suitcase />
      <Umbrella />
    </AnimatedScene>
  )
}
