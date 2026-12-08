import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon.jsx'
import { RainbowLogo } from '../ui/RainbowLogo.jsx'

export function StoreFooter() {
  return (
    <footer className="ts-footer">
      <div className="ts-footer-inner">
        <div className="ts-footer-brand">
          <span className="ts-footer-logo">
            <RainbowLogo title="Logotipo oficial de BOLIVIAMAR" />
          </span>
          <div>
            <strong>BOLIVIAMAR</strong>
            <p>Juguetes que inspiran, momentos que se recuerdan.</p>
          </div>
        </div>

        <div className="ts-footer-links">
          <div>
            <h4>Tienda</h4>
            <Link to="/inicio" data-tooltip="Volver a la página principal">
              Inicio
            </Link>
            <Link to="/catalogo" data-tooltip="Explorar todos los juguetes disponibles">
              Catálogo
            </Link>
            <Link to="/login" data-tooltip="Iniciar sesión o crear tu cuenta">
              Mi cuenta
            </Link>
          </div>
          <div>
            <h4>Información</h4>
            <Link to="/proyecto/generalidades" data-tooltip="Leer el informe académico del proyecto">
              Informe académico
            </Link>
            <Link to="/proyecto/estructurado">II. Estructurado</Link>
            <Link to="/proyecto/objetos">III. Orientado a objetos</Link>
            <Link to="/videos">Videos</Link>
            <a
              href="#contacto"
              data-tooltip="Ver nuestros datos de contacto"
              onClick={(event) => {
                event.preventDefault()
                document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Contacto
            </a>
            <span>La Paz · El Alto · Cochabamba</span>
          </div>
        </div>

        <div className="ts-footer-contact" id="contacto">
          <h4>Visítanos</h4>
          <p>
            <Icon name="geo-alt" /> Calle Uyustus esq. Angelica Ascui Nro. 489, Zona Callampaya
          </p>
          <p>
            <Icon name="telephone" /> 67166201
          </p>
          <p>
            <Icon name="envelope" /> juanvargas2@gmail.com
          </p>
        </div>
      </div>

      <div className="ts-footer-bottom">
        <span>© 2026 BOLIVIAMAR S.R.L. Todos los derechos reservados.</span>
        <span>Hecho con ❤️ para los más pequeños.</span>
      </div>
    </footer>
  )
}
