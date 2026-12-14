import Button from '../components/Button/Button.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

export default function NotFound() {
  usePageMeta({ title: 'Página no encontrada | Book&Travel', description: '' })
  return (
    <section className="section notfound">
      <div className="wrap">
        <p className="notfound__code tabular">GYE → ???</p>
        <h1>Este destino no está en nuestro mapa.</h1>
        <p>La página que buscas no existe o cambió de lugar.</p>
        <div className="notfound__actions">
          <Button to="/" variant="primary">
            Volver al inicio
          </Button>
          <Button to="/paquetes" variant="secondary">
            Ver paquetes
          </Button>
        </div>
      </div>
    </section>
  )
}
