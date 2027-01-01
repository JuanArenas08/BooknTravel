import { useId } from 'react'
import AnimatedScene from './AnimatedScene.jsx'
import './ItineraryScene.css'

const DEEP = 'var(--blue-900)'
const NAVY = 'var(--blue)'
const YELLOW = 'var(--yellow)'
const AMBER = 'var(--yellow-600)'
const MINT = '#c9e8dc'
const LEAF = '#4f9a7c'
const GREEN = '#006a56'
const SKY = '#cfe3f3'
const SEA = '#3fa9b5'
const SEA_LIGHT = '#8fd6d8'
const SAND = '#fbe6b8'
const ROCK = '#5d4b47'
const ROCK_LIGHT = '#7d6760'
const SKIN = '#f2c9a8'
const PAPER = 'var(--white)'

function Tortoise() {
  return (
    <>
      <path d="M0 0h120v120H0z" fill={MINT} />
      <path d="M0 62c22-20 42-18 62-4s40 10 58-4v66H0z" fill={LEAF} opacity=".55" />
      <path d="M0 88c36-8 84-8 120 0v32H0z" fill={GREEN} />
      <g className="itinerary-scene__tortoise">
        <path d="M36 80v14M50 82v12M70 82v12M82 80v14" stroke={ROCK} strokeWidth="9" strokeLinecap="round" />
        <g className="itinerary-scene__neck">
          <path d="M82 76c10 0 10-8 12-18" fill="none" stroke={ROCK_LIGHT} strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="98" cy="55" rx="9" ry="6.5" fill={ROCK_LIGHT} />
          <circle cx="100" cy="53" r="1.7" fill={DEEP} />
        </g>
        <path d="M26 82c0-46 64-46 64 0z" fill={AMBER} />
        <path d="M58 48l-11 12 4 15h14l4-15zM47 60l-15 3M69 60l15 3M51 75l-4 7M65 75l4 7" fill="none" stroke={ROCK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M23 82h70" stroke={ROCK} strokeWidth="6" strokeLinecap="round" />
      </g>
    </>
  )
}

function Beach() {
  return (
    <>
      <path d="M0 0h120v120H0z" fill={SKY} />
      <circle className="itinerary-scene__sun" cx="42" cy="36" r="14" fill={YELLOW} />
      <path d="M0 56h120v64H0z" fill={SEA} />
      <path className="itinerary-scene__wave" d="M-10 70q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v12h-180z" fill={SEA_LIGHT} />
      <path className="itinerary-scene__wave itinerary-scene__wave--near" d="M-10 82q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v14h-180z" fill={PAPER} />
      <path d="M0 92c40-9 80-7 120 2v26H0z" fill={SAND} />
      <g fill={GREEN}>
        <rect x="83" y="58" width="8" height="42" rx="4" fill={ROCK_LIGHT} />
        <ellipse cx="87" cy="52" rx="10" ry="14" />
        <ellipse cx="73" cy="44" rx="8" ry="11" transform="rotate(-32 73 44)" />
        <ellipse cx="101" cy="42" rx="8" ry="11" transform="rotate(30 101 42)" />
        <ellipse cx="88" cy="31" rx="7" ry="10" />
      </g>
    </>
  )
}

function Crevice() {
  return (
    <>
      <path d="M0 0h120v120H0z" fill={SKY} />
      <path d="M0 74h120v46H0z" fill={SEA} />
      <path className="itinerary-scene__glint" d="M44 82h18M68 92h14M40 102h12" stroke={SEA_LIGHT} strokeWidth="4" strokeLinecap="round" />
      <path d="M0 0h32l6 24-8 18 12 20-6 20 8 16-10 22H0z" fill={ROCK} />
      <path d="M120 0H92l-8 20 8 22-12 20 8 22-6 14 8 22h30z" fill={ROCK_LIGHT} />
      <path d="M8 30l16 6M6 58l20 4M10 88l14-2M106 28l-10 6M112 60l-16 4M110 92l-12-2" stroke={DEEP} strokeWidth="3" strokeLinecap="round" opacity=".35" />
      <g className="itinerary-scene__swimmer">
        <g transform="translate(-15 -20) scale(1.25)">
          <path d="M70 76V60q0-4 4-4" fill="none" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="72" r="10" fill={SKIN} />
          <path d="M50 70a10 10 0 0120 0c-6-4-14-4-20 0z" fill={DEEP} />
          <rect x="52" y="69" width="16" height="7" rx="3.5" fill={SEA_LIGHT} stroke={NAVY} strokeWidth="2" />
        </g>
      </g>
      <path d="M44 82q8-6 16 0t16 0v6H44z" fill={SEA} />
    </>
  )
}

function Takeoff() {
  return (
    <>
      <path d="M0 0h120v120H0z" fill={SKY} />
      <circle cx="88" cy="30" r="11" fill={YELLOW} />
      <path className="itinerary-scene__cloud" d="M14 52a8 8 0 018-8 11 11 0 0121-2 8 8 0 016 15H21a7 7 0 01-7-5z" fill={PAPER} />
      <path d="M0 92c30-10 50-4 70-8s34-8 50-2v38H0z" fill={LEAF} />
      <path d="M0 102h120v18H0z" fill={NAVY} />
      <path d="M12 111h16M42 111h16M72 111h16M102 111h16" stroke={PAPER} strokeWidth="3" />
      <g className="itinerary-scene__plane">
        <g className="itinerary-scene__hover">
          <g transform="rotate(-16 62 72)">
            <path d="M26 72l-9-17h9l12 13z" fill={AMBER} />
            <path d="M24 70c0-5 6-6 12-6h46c10 0 17 5 18 10 0 4-6 6-14 6H40c-10 0-16-4-16-10z" fill={PAPER} />
            <path d="M84 65c8 1 13 4 15 8H86z" fill={NAVY} />
            <path d="M44 70h32" stroke={NAVY} strokeWidth="3.5" strokeDasharray="4 4" />
            <path d="M66 75H52L38 94h9z" fill={AMBER} />
          </g>
        </g>
      </g>
    </>
  )
}

const SCENES = { tortuga: Tortoise, playa: Beach, grietas: Crevice, vuelo: Takeoff }

/** Viñeta redonda de un día del itinerario. */
export default function ItineraryScene({ name }) {
  const clipId = useId()
  const Scene = SCENES[name]
  if (!Scene) return null
  return (
    <AnimatedScene viewBox="0 0 120 120" className="itinerary-scene">
      <clipPath id={clipId}><circle cx="60" cy="60" r="60" /></clipPath>
      <g clipPath={`url(#${clipId})`}><Scene /></g>
    </AnimatedScene>
  )
}
