// Emblemas propios de cada servicio de visa (SVG de línea, colores de marca).
// Diseñados para la web; no son escudos ni sellos oficiales.
const base = { viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export function EmblemUSA(props) {
  return (
    <svg {...base} {...props}>
      <path d="M10 12v44" />
      <path d="M10 14c8-4 14 4 22 0s14-4 22 0v26c-8-4-14 4-22 0s-14-4-22 0" fill="var(--emblem-fill)" />
      <path d="M10 14c4-2 8-1 12 0v13c-4-1-8-2-12 0z" fill="var(--emblem-accent)" stroke="none" />
      <path d="M22 21c3 1 6 1 10-1s8-2 12 0 7 1 10 0M10 33c7-3 14 3 22 0s14-3 22 0" />
    </svg>
  )
}

export function EmblemESTA(props) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="12" width="48" height="32" rx="4" fill="var(--emblem-fill)" />
      <path d="M24 52h16M32 44v8" />
      <circle cx="40" cy="28" r="8" fill="var(--emblem-accent)" stroke="none" />
      <path d="m36.5 28 2.5 2.5 5-5" />
      <path d="M14 30l8-3-3-7 3-1 6 6 5-2" />
    </svg>
  )
}

export function EmblemSchengen(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="32" cy="32" r="28" fill="var(--emblem-fill)" />
      <g fill="var(--emblem-accent)" stroke="none"><polygon points='52.00,27.80 53.11,30.47 55.99,30.70 53.80,32.58 54.47,35.40 52.00,33.89 49.53,35.40 50.20,32.58 48.01,30.70 50.89,30.47' /><polygon points='49.32,37.80 50.43,40.47 53.31,40.70 51.12,42.58 51.79,45.40 49.32,43.89 46.85,45.40 47.52,42.58 45.33,40.70 48.21,40.47' /><polygon points='42.00,45.12 43.11,47.79 45.99,48.02 43.80,49.90 44.47,52.72 42.00,51.21 39.53,52.72 40.20,49.90 38.01,48.02 40.89,47.79' /><polygon points='32.00,47.80 33.11,50.47 35.99,50.70 33.80,52.58 34.47,55.40 32.00,53.89 29.53,55.40 30.20,52.58 28.01,50.70 30.89,50.47' /><polygon points='22.00,45.12 23.11,47.79 25.99,48.02 23.80,49.90 24.47,52.72 22.00,51.21 19.53,52.72 20.20,49.90 18.01,48.02 20.89,47.79' /><polygon points='14.68,37.80 15.79,40.47 18.67,40.70 16.48,42.58 17.15,45.40 14.68,43.89 12.21,45.40 12.88,42.58 10.69,40.70 13.57,40.47' /><polygon points='12.00,27.80 13.11,30.47 15.99,30.70 13.80,32.58 14.47,35.40 12.00,33.89 9.53,35.40 10.20,32.58 8.01,30.70 10.89,30.47' /><polygon points='14.68,17.80 15.79,20.47 18.67,20.70 16.48,22.58 17.15,25.40 14.68,23.89 12.21,25.40 12.88,22.58 10.69,20.70 13.57,20.47' /><polygon points='22.00,10.48 23.11,13.15 25.99,13.38 23.80,15.26 24.47,18.08 22.00,16.57 19.53,18.08 20.20,15.26 18.01,13.38 20.89,13.15' /><polygon points='32.00,7.80 33.11,10.47 35.99,10.70 33.80,12.58 34.47,15.40 32.00,13.89 29.53,15.40 30.20,12.58 28.01,10.70 30.89,10.47' /><polygon points='42.00,10.48 43.11,13.15 45.99,13.38 43.80,15.26 44.47,18.08 42.00,16.57 39.53,18.08 40.20,15.26 38.01,13.38 40.89,13.15' /><polygon points='49.32,17.80 50.43,20.47 53.31,20.70 51.12,22.58 51.79,25.40 49.32,23.89 46.85,25.40 47.52,22.58 45.33,20.70 48.21,20.47' /></g>
    </svg>
  )
}

export function EmblemAlemania(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 54h48" />
      <path d="M10 22h44v-6H10z" fill="var(--emblem-fill)" />
      <path d="M24 16v-4h16v4" fill="var(--emblem-accent)" />
      <path d="M13 22v32M21 22v32M29 22v32M35 22v32M43 22v32M51 22v32" />
      <path d="M10 26h44" />
    </svg>
  )
}

export function EmblemConsulta(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 14h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 7v-7H8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z" fill="var(--emblem-fill)" />
      <path d="M46 26h10a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-2v6l-7-6H36a4 4 0 0 1-4-4v-2" fill="var(--emblem-accent)" />
      <path d="M13 24h20M13 29h12" />
    </svg>
  )
}

export const EMBLEMS = { americana: EmblemUSA, esta: EmblemESTA, schengen: EmblemSchengen, alemania: EmblemAlemania, consulta: EmblemConsulta }
