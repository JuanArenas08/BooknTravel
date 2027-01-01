import { useId, useRef } from 'react'
import { useInView } from 'motion/react'
import './StudentPassport.css'

const NAVY = '#233f60'
const DEEP = '#091f38'
const YELLOW = '#f6bf50'
const HOODIE = '#5b7fa8'
const HOODIE_SHADE = '#48698f'
const SKIN = '#f2c9a8'
const SKIN_SHADE = '#e3ae86'
const HAIR = '#3a2a26'
const PAPER = '#fff'

function Head() {
  return (
    <>
      <path d="M92 96h24v28c0 8-24 8-24 0z" fill={SKIN_SHADE} />
      <circle cx="78" cy="82" r="6" fill={SKIN_SHADE} />
      <circle cx="130" cy="82" r="6" fill={SKIN} />
      <path d="M79 66c0-18 50-18 50 0v20c0 16-12 26-25 26S79 102 79 86z" fill={SKIN} />
      <path d="M76 78c-8-26 6-44 30-43 20-2 34 16 26 43-3-4-4-9-4-15-12 2-24-1-31-8-3 8-9 13-17 14 0 3-1 6-4 9z" fill={HAIR} />
      <path d="M89 73q5-3 9 0M110 73q5-3 9 0" fill="none" stroke={HAIR} strokeWidth="2.2" strokeLinecap="round" />
      <g className="student-passport__eyes" fill={DEEP}>
        <circle cx="94" cy="82" r="2.6" />
        <circle cx="114" cy="82" r="2.6" />
      </g>
      <path d="M96 95q8 8 16 0" fill="none" stroke={DEEP} strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}

function Torso() {
  return (
    <>
      <path d="M44 222c-2-50 10-86 44-94h32c34 8 46 44 44 94z" fill={HOODIE} />
      <path d="M84 129c4 20 36 20 40 0l-8-6c-4 9-20 9-24 0z" fill={HOODIE_SHADE} />
      <path d="M70 136c-5 24-6 50-5 86M138 136c5 24 6 50 5 86" fill="none" stroke={NAVY} strokeWidth="9" />
    </>
  )
}

function Books() {
  return (
    <>
      <g transform="rotate(-8 92 186)">
        <rect x="72" y="156" width="46" height="58" rx="4" fill={PAPER} />
        <rect x="66" y="160" width="46" height="58" rx="4" fill={NAVY} />
        <path d="M75 173h22M75 181h14" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M58 158c-10 20-8 40 8 42l30 1" fill="none" stroke={HOODIE_SHADE} strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="104" cy="201" r="10" fill={SKIN} />
    </>
  )
}

function Passport() {
  return (
    <g className="student-passport__document">
      <rect x="171" y="30" width="52" height="70" rx="6" fill={DEEP} />
      <g fill="none" stroke={YELLOW} strokeWidth="2">
        <circle cx="197" cy="61" r="13" />
        <ellipse cx="197" cy="61" rx="5.5" ry="13" />
        <path d="M184 61h26" />
      </g>
      <text x="197" y="42" textAnchor="middle" fontSize="6.6" fontWeight="700" letterSpacing=".4" fill={YELLOW}>PASAPORTE</text>
      <path d="M188 83h18" stroke={YELLOW} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function RaisedArm() {
  return (
    <>
      <path d="M148 152l33 28" stroke={HOODIE_SHADE} strokeWidth="23" strokeLinecap="round" />
      <g className="student-passport__forearm">
        <path d="M181 180l12-54" stroke={HOODIE} strokeWidth="22" strokeLinecap="round" />
        <path d="M193 122l2-9" stroke={SKIN_SHADE} strokeWidth="14" />
        <circle cx="196" cy="103" r="11" fill={SKIN_SHADE} />
        <Passport />
        <path d="M190 106l-3-13" stroke={SKIN} strokeWidth="8" strokeLinecap="round" />
      </g>
    </>
  )
}

/** Estudiante que levanta su pasaporte. Decorativo: se detiene fuera de pantalla. */
export default function StudentPassport() {
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.5 })
  const clipId = useId()
  return (
    <svg ref={ref} viewBox="18 20 208 194" aria-hidden="true"
      className={`student-passport${visible ? ' is-playing' : ''}`}>
      <clipPath id={clipId}>
        <path d="M0 0h240v118h-32a94 94 0 01-188 0H0z" />
      </clipPath>
      <circle cx="114" cy="118" r="94" fill={YELLOW} />
      <g clipPath={`url(#${clipId})`}>
        <Torso />
        <Head />
        <Books />
      </g>
      <RaisedArm />
    </svg>
  )
}
