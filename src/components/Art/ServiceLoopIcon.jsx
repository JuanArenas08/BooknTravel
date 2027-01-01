// Ilustraciones originales para los accesos rápidos del inicio.
const drawings = {
  galapagos: <><path d="M4 18c3-2 5-2 8 0s5 2 8 0M5 14c1-4 4-6 7-6s6 2 7 6H5Z"/><path d="M9 10l3-2 3 2-1 4h-4z"/></>,
  panama: <><path d="M3 19h18M4 17V9h4v8M9 17V5h5v12M15 17v-6h5v6M11 8h1m-1 3h1m-1 3h1"/></>,
  punta: <><path d="M3 19c3-2 6-2 9 0s6 2 9 0M12 17c0-6 1-9 3-12M15 6c-3-3-6-2-8 0 3-1 5 0 6 1m2-1c2-3 5-3 7-1-3 0-4 1-5 2"/></>,
  americana: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5M16 15l.8 1.4 1.6.3-1.1 1 .2 1.5-1.5-.7-1.4.7.2-1.5-1.1-1 1.6-.3z"/></>,
  esta: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M7 9h5m-5 3h3m4-3 1.5 1.5L18 8"/></>,
  schengen: <><circle cx="12" cy="12" r="9"/><path d="M12 5v2m0 10v2M5 12h2m10 0h2M7 7l1.5 1.5m7 7L17 17M17 7l-1.5 1.5m-7 7L7 17"/><circle cx="12" cy="12" r="2"/></>,
  alemania: <><path d="M5 20h14M6 20V9h12v11M5 9l7-5 7 5M10 20v-6h4v6M9 11h.01M15 11h.01"/></>,
  seguro: <><path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6l8-3Z"/><path d="M12 7v8m-4-4h8"/></>,
  traslado: <><path d="M3 16V10l3-4h11l4 4v6H3Zm2-6h14M7 16v2m10-2v2M7 13h2m6 0h2"/><circle cx="7" cy="18" r="1"/><circle cx="17" cy="18" r="1"/></>,
}
const colors = {
  galapagos: ['#cce8da', '#08765b'], panama: ['#dce8f9', '#2360a1'], punta: ['#c8efe9', '#087d79'],
  americana: ['#f9d8dd', '#a33343'], esta: ['#d5e9ff', '#205c9e'], schengen: ['#d9e2fc', '#284c9f'],
  alemania: ['#ffe5b9', '#a45d0c'], seguro: ['#d2ebe1', '#08705d'], traslado: ['#ffebc1', '#986105'],
}
export default function ServiceLoopIcon({ name, size = 26 }) {
  const [background, accent] = colors[name] ?? ['#fcebc6', '#986105']
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#173454" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="11" fill={background} stroke="none" /><g style={{ '--loop-accent': accent }} className="loop-art">{drawings[name]}</g></svg>
}
