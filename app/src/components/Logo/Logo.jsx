import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import logoOnBlue from '../../assets/logo-on-blue.png'

// Logo original Book&Travel (PNG entregado). Reemplazar por el SVG oficial cuando exista.
export default function Logo({ onBlue = false, height = 30 }) {
  return (
    <Link to="/" className="logo" aria-label="Book&Travel, ir al inicio" style={{ display: 'inline-flex' }}>
      <img src={onBlue ? logoOnBlue : logo} alt="Book&Travel" height={height} style={{ height, width: 'auto' }} />
    </Link>
  )
}
