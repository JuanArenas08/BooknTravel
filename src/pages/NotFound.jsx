import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

// Página 404: un avión que dio la vuelta sin encontrar su destino.
function LostPlane() {
  return (
    <svg className="nf__art" viewBox="0 0 360 220" aria-hidden="true">
      <circle cx="180" cy="120" r="96" fill="#eef3f9" />
      <path className="nf__loop" d="M70 150 C40 60 170 20 210 80 S330 170 290 100 S210 40 180 120" fill="none" stroke="#c3cfdc" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <g className="nf__plane" transform="translate(186 112) rotate(-28)">
        <path d="M21 4.2c-.7-.7-2-.6-2.9.2l-3.6 3.3-8.3-2.4-1.7 1.7 6.6 3.9-3.1 3.4-2.6-.5-1.2 1.2 3.2 1.9 1.9 3.2 1.2-1.2-.5-2.6 3.4-3.1 3.9 6.6 1.7-1.7-2.4-8.3 3.3-3.6c.8-.9.9-2.2.2-2.9z" transform="translate(-30 -30) scale(2.5)" fill="#2e4869" />
      </g>
      <g className="nf__q">
        <circle cx="282" cy="58" r="24" fill="#ecba53" />
        <text x="282" y="68" textAnchor="middle" fontSize="28" fontWeight="800" fill="#1a2b40" fontFamily="Inter Variable, sans-serif">?</text>
      </g>
      <rect x="40" y="186" width="112" height="22" rx="6" fill="#2e4869" />
      <text x="96" y="201" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ecba53" fontFamily="Inter Variable, sans-serif" letterSpacing="1">VUELO 404</text>
    </svg>
  )
}

const LINKS = [
  ['/visas', 'Asesoría de visas'],
  ['/paquetes', 'Paquetes turísticos'],
  ['/seguros', 'Seguros de viaje'],
  ['/contacto', 'Contacto'],
]

export default function NotFound() {
  usePageMeta({ title: 'Página no encontrada | Book&Travel', description: 'La página que buscas no existe o cambió de lugar.', noindex: true })
  return (
    <section className="section notfound nf">
      <div className="wrap nf__grid">
        <LostPlane />
        <div>
          <p className="notfound__code tabular">GYE → ???</p>
          <h1>Este destino no está en nuestro mapa.</h1>
          <p>La página que buscas no existe o cambió de lugar. Elige a dónde quieres ir:</p>
          <ul className="nf__links">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
          <div className="notfound__actions">
            <Button to="/" variant="primary">
              Volver al inicio
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
