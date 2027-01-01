import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import './TransferRoute.css'

const WIDTH = 400
const HEIGHT = 226
const SPEED = 62 // unidades del mapa por segundo
const STOP = 1100 // pausa en casa y en el aeropuerto, en ms
const TURN = 450 // media vuelta del auto al salir de regreso, en ms
const SAMPLES = 32

// Mapa referencial con el norte arriba. El Daule separa Guayaquil de Samborondón y el Babahoyo
// separa Samborondón de Durán; aguas abajo del Puente de la Unidad Nacional forman el Guayas.
const CITIES = {
  Guayaquil: { home: [72, 172], label: [72, 210], route: 'M72 172C72 148 104 154 104 130V104' },
  Durán: { home: [340, 154], label: [340, 192], route: 'M340 154V126Q340 104 318 104H104' },
  Samborondón: { home: [216, 48], label: [216, 18], route: 'M216 48V82Q216 104 194 104H104' },
}

const at = ([x, y], angle = 0) => `translate(${(x / WIDTH) * 100}%, ${(y / HEIGHT) * 100}%) rotate(${angle}deg)`

/** Puntos de la ruta con el giro del auto; `back` la recorre de regreso. */
function samplePath(path, back) {
  const total = path.getTotalLength()
  let last
  return Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const t = i / SAMPLES
    const eased = t * t * (3 - 2 * t)
    const d = total * (back ? 1 - eased : eased)
    const a = path.getPointAtLength(Math.max(0, d - 1))
    const b = path.getPointAtLength(Math.min(total, d + 1))
    const p = path.getPointAtLength(d)
    let angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + (back ? 180 : 0)
    // Sin esto, pasar de 180° a -180° haría girar el auto en redondo.
    while (last !== undefined && angle - last > 180) angle -= 360
    while (last !== undefined && angle - last < -180) angle += 360
    last = angle
    return { t, transform: at([p.x, p.y], angle) }
  })
}

/** Ida, espera en el aeropuerto mientras despega el avión, regreso y espera en casa. */
function animateTrip(path, car, plane) {
  const drive = (path.getTotalLength() / SPEED) * 1000 + 900
  const duration = 2 * (drive + STOP)
  const leg = (back, start) => samplePath(path, back).map(({ t, transform }) => ({ transform, offset: (start + t * drive) / duration }))
  const there = leg(false, 0)
  const back = leg(true, drive + STOP)
  const takeoff = drive / duration
  const gone = (drive + 1900) / duration
  const options = { duration, iterations: Infinity }
  return [
    car.animate([...there, { ...there.at(-1), offset: (drive + STOP - TURN) / duration }, ...back, { ...back.at(-1), offset: 1 }], options),
    plane.animate([
      { offset: 0, opacity: 0, transform: at([112, 76], -40) },
      { offset: takeoff, opacity: 0, transform: at([112, 76], -40) },
      { offset: takeoff + 250 / duration, opacity: 1, transform: at([120, 66], -50) },
      { offset: gone, opacity: 1, transform: at([176, -24], -58) },
      { offset: 1, opacity: 0, transform: at([176, -24], -58) },
    ], options),
  ]
}

function Terrain() {
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill="#edf3e6" />
      <g fill="none" stroke="#fff" strokeWidth="3">
        <path d="M0 60H120M0 146H150M0 190H160M34 0V226M132 60V226" />
        <path d="M180 30H250M196 66H244M190 0V60M244 0V70" />
        <path d="M290 24H400M290 154H400M290 200H400M372 0V226M306 104V226" />
      </g>
      <path d="M124 -4C128 34 158 56 160 98C161 138 184 150 180 176C178 196 170 210 166 230H256C250 208 254 190 260 172C270 146 282 132 283 102C286 64 320 42 330 -4H290C282 36 250 54 246 98C244 122 236 134 220 134C196 134 182 122 180 98C178 52 146 36 144 -4Z" fill="#b5d7ea" />
    </>
  )
}

function Roads() {
  return (
    <g fill="none">
      {/* barandas de los dos tramos del puente */}
      <path d="M154 104H186M240 104H288" stroke="#4d7797" strokeWidth="17" />
      {Object.values(CITIES).map(({ route }) => (
        <path key={route} d={route} stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      ))}
    </g>
  )
}

function Airport() {
  return (
    <g transform="translate(66 56)">
      <path d="M52 2h14v36H52z" fill="#003c6a" />
      <path d="M46 -6h26l-4 12H50z" fill="#4d7797" stroke="#003c6a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 42V20Q29 4 58 20V42Z" fill="#fff" stroke="#003c6a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M8 32H50" stroke="#b5d7ea" strokeWidth="8" strokeDasharray="9 2" />
      <text x="29" y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill="#003c6a">GYE</text>
    </g>
  )
}

function House() {
  return (
    <g className="transfer-map__house">
      <circle r="21" fill="#003c6a" stroke="#fff" strokeWidth="3" />
      <path d="M-8 -1V10H8V-1" fill="#fff" />
      <path d="M-12 0L0 -11L12 0Z" fill="#f6b63c" stroke="#f6b63c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-2.5 10V3h5v7z" fill="#003c6a" />
    </g>
  )
}

/** Mapa del traslado: cada ciudad marca su propia ruta entre la casa y el aeropuerto. */
export default function TransferRoute({ city, description }) {
  const reduce = useReducedMotion()
  const map = useRef(null)
  const route = useRef(null)
  const car = useRef(null)
  const plane = useRef(null)
  const trip = useRef([])
  const visible = useInView(map, { amount: 0.4 })
  const playing = useRef(visible)

  useEffect(() => {
    if (reduce) return
    trip.current = animateTrip(route.current, car.current, plane.current)
    if (!playing.current) trip.current.forEach((animation) => animation.pause())
    return () => trip.current.forEach((animation) => animation.cancel())
  }, [city, reduce])

  useEffect(() => {
    playing.current = visible
    if (!reduce) trip.current.forEach((animation) => (visible ? animation.play() : animation.pause()))
  }, [visible, reduce])

  return (
    <div className="transfer-map" ref={map} role="img" aria-label={`Mapa referencial del traslado entre ${city} y el aeropuerto de Guayaquil. ${description}.`}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        <Terrain />
        <Roads />
        <path key={city} ref={route} className="transfer-map__route" d={CITIES[city].route} pathLength="1" />
        <g className="transfer-map__river">
          <text x="120" y="22" textAnchor="end">Río Daule</text>
          <text x="310" y="62">Río Babahoyo</text>
          <text x="215" y="178" textAnchor="middle">Río<tspan x="215" dy="15">Guayas</tspan></text>
        </g>
        <Airport />
        {Object.entries(CITIES).map(([name, { home, label }]) => (
          <g key={name} className={name === city ? 'transfer-map__city is-selected' : 'transfer-map__city'}>
            <g transform={`translate(${home})`}>
              {name === city ? <House /> : <circle r="6" fill="#fff" stroke="#003c6a" strokeWidth="3" />}
            </g>
            <text x={label[0]} y={label[1]} textAnchor="middle">{name}</text>
          </g>
        ))}
      </svg>
      <div className="transfer-map__mover" ref={car} style={{ transform: at(CITIES[city].home) }} hidden={reduce}>
        <svg className="transfer-map__car" viewBox="-17 -10 34 20" aria-hidden="true">
          <rect x="-16" y="-9" width="32" height="18" rx="6" fill="#f6b63c" stroke="#fff" strokeWidth="2" />
          <rect x="-4" y="-6.5" width="9" height="13" rx="2" fill="#003c6a" />
          <rect x="-12" y="-5.5" width="4" height="11" rx="1.5" fill="#003c6a" />
        </svg>
      </div>
      <div className="transfer-map__mover" ref={plane} style={{ transform: at([140, 38], -50) }}>
        <svg className="transfer-map__plane" viewBox="-20 -16 40 32" aria-hidden="true">
          <path d="M18 0C18 -2 14 -3 10 -3H4L-5 -15H-9L-4 -3H-12L-16 -8H-19L-17 0L-19 8H-16L-12 3H-4L-9 15H-5L4 3H10C14 3 18 2 18 0Z" fill="#003c6a" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
