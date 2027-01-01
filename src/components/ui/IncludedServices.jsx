import { createElement, useRef } from 'react'
import { useInView } from 'motion/react'
import { serviceIcon } from './serviceIcons.js'
import './IncludedServices.css'

// Cada servicio conserva su texto original y aparece en una sola categoría.
function groupServices(services) {
  const groups = [
    { title: 'Vuelos y traslados', items: [] },
    { title: 'Estancia y comidas', items: [] },
    { title: 'Experiencias y asistencia', items: [] },
  ]
  for (const text of services) {
    const group = /vuelos|equipaje|artículo personal|traslados/i.test(text) ? 0
      : /noches|alojamiento|alimentación|desayunos|bebidas|piscinas/i.test(text) ? 1 : 2
    groups[group].items.push(text)
  }
  return groups.filter(group => group.items.length)
}

function Service({ text }) {
  // La aclaración entre paréntesis baja a una segunda línea.
  const [, name, detail] = text.match(/^(.*?)\s*(\(.+\))?$/)
  return (
    <li>
      {createElement(serviceIcon(text), { size: 26 })}
      <span>{name}{detail && <small> {detail}</small>}</span>
    </li>
  )
}

function Compartment({ title, items }) {
  return (
    <section className="suitcase__group">
      <h4>{title}</h4>
      <p>{items.length} {items.length === 1 ? 'servicio incluido' : 'servicios incluidos'}</p>
      <ul>{items.map(text => <Service key={text} text={text} />)}</ul>
    </section>
  )
}

/** Sombrero, pasaporte y gafas: lo que va contigo en la maleta. */
function PackedThings() {
  return (
    <svg className="suitcase__things" viewBox="0 0 280 170" aria-hidden="true" focusable="false">
      <ellipse cx="104" cy="88" rx="92" ry="72" fill="#f6b63c" />
      <g fill="none" stroke="#fdf0d8" strokeWidth="2">
        <ellipse cx="104" cy="88" rx="83" ry="64" />
        <ellipse cx="104" cy="88" rx="73" ry="56" strokeDasharray="7 5" />
        <ellipse cx="104" cy="88" rx="63" ry="48" />
      </g>
      <path d="M54 88a50 38 0 00100 0l-5-22H59z" fill="#003c6a" />
      <path d="M58 70c0-20 20-34 46-34s46 14 46 34-20 32-46 32-46-12-46-32z" fill="#f6b63c" />
      <path d="M72 62c18 12 46 12 64 0M82 51c13 7 31 7 44 0" fill="none" stroke="#fdf0d8" strokeWidth="2.5" strokeLinecap="round" />
      <g transform="rotate(9 220 84)">
        <rect x="182" y="28" width="78" height="108" rx="8" fill="#003c6a" />
        <circle cx="221" cy="74" r="20" fill="none" stroke="#f6b63c" strokeWidth="3" />
        <path d="M201 74h40M221 54c-12 12-12 28 0 40M221 54c12 12 12 28 0 40" fill="none" stroke="#f6b63c" strokeWidth="2.5" />
        <path d="M204 112h34M211 121h20" stroke="#f6b63c" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="rotate(-7 160 140)" stroke="#f2f5f8" strokeWidth="3">
        <path d="M110 126h40q5 0 5 6c0 16-8 25-22 25s-24-9-24-25q0-6 1-6zM168 126h40q1 0 1 6c0 16-10 25-24 25s-22-9-22-25q0-6 5-6z" fill="#265980" />
        <path d="M154 132q5-5 10 0" fill="none" stroke="#265980" strokeWidth="5" />
      </g>
    </svg>
  )
}

/** Maleta abierta: lo que la tarifa ya trae, a la vista y por compartimentos. */
export default function IncludedServices({ includes }) {
  const ref = useRef(null)
  const open = useInView(ref, { once: true, amount: 0.3 })
  const groups = groupServices(includes)
  const lid = groups.at(-1)
  return (
    <div ref={ref} className={`suitcase${open ? ' is-open' : ''}`}>
      <span className="suitcase__handle" aria-hidden="true" />
      <div className="suitcase__half suitcase__half--base">
        {groups.slice(0, -1).map(group => <Compartment key={group.title} {...group} />)}
      </div>
      <div className="suitcase__half suitcase__half--lid">
        <Compartment {...lid} />
        {lid.items.length < 4 && <PackedThings />}
        <span className="suitcase__shell" aria-hidden="true" />
      </div>
    </div>
  )
}
