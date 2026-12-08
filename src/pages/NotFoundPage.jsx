import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon.jsx'

export function NotFoundPage() {
  return (
    <div className="ts-page">
      <section className="ts-not-found">
        <span className="ts-not-found-emoji" aria-hidden="true">
          🧭
        </span>
        <span className="ts-eyebrow">Página no encontrada</span>
        <h1>Esta página se perdió entre los juguetes</h1>
        <p>
          La dirección que buscas no existe o cambió de lugar. Puedes volver al inicio o explorar el
          catálogo para encontrar algo especial.
        </p>
        <div className="ts-not-found-actions">
          <Link className="ts-btn ts-btn-primary" to="/inicio" data-tooltip="Ir a la página principal">
            <Icon name="house-door-fill" /> Volver al inicio
          </Link>
          <Link className="ts-btn ts-btn-outline" to="/catalogo" data-tooltip="Explorar todos los juguetes disponibles">
            <Icon name="shop-window" /> Ver catálogo
          </Link>
        </div>
      </section>
    </div>
  )
}
