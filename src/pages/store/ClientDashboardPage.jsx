import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDateTime, initials, roleInfo } from '../../lib/auth.js'
import { formatMoney } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Kpi } from '../../components/ui/Kpi.jsx'
import { ProductCard } from '../../components/ui/ProductCard.jsx'

export function ClientDashboardPage() {
  const { currentUser } = useAuth()
  const { state } = useInventory()
  const { count, subtotal, addItem } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const orders = (state.ventas || [])
    .filter((sale) => sale.clienteId === currentUser.id)
    .slice()
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
  const totalSpent = orders.reduce((total, sale) => total + Number(sale.total), 0)
  const recommendations = state.productos
    .filter((product) => product.activo !== false && product.destacado)
    .slice(0, 4)
  const role = roleInfo(currentUser.rol)

  const handleAdd = (product) => {
    const result = addItem(product.id, 1)
    if (result.ok) showToast(`${product.nombre} se agregó al carrito`)
    else {
      showToast(result.error)
      if (result.requiresAuth) navigate('/login')
    }
  }

  return (
    <div className="ts-page">
      <section className="ts-account-hero">
        <div className="ts-account-hero-copy">
          <span className="ts-eyebrow">
            <Icon name="stars" /> Mi cuenta
          </span>
          <h1>¡Hola, {currentUser.nombre.split(' ')[0]}! 👋</h1>
          <p>
            Este es tu espacio en BOLIVIAMAR. Revisa tus compras, tu carrito y tus datos personales.
          </p>
          <div className="ts-hero-actions">
            <Button
              to="/catalogo"
              variant="primary"
              data-tooltip="Explorar todos los juguetes disponibles"
            >
              <Icon name="shop-window" /> Explorar catálogo
            </Button>
            <Button
              to="/mis-compras"
              variant="outline"
              data-tooltip="Consultar el historial de tus pedidos"
            >
              <Icon name="receipt" /> Mis compras
            </Button>
          </div>
        </div>
        <div className="ts-account-badge">
          <span className={`ts-avatar ts-avatar-lg ts-avatar-${role.tone}`}>
            {initials(currentUser.nombre)}
          </span>
          <strong>{currentUser.nombre}</strong>
          <span>{role.label}</span>
          <small>{currentUser.correo}</small>
        </div>
      </section>

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi icon={<Icon name="receipt" />} label="Compras realizadas" value={orders.length} tone="red" />
        <Kpi
          icon={<Icon name="cash-coin" />}
          label="Total invertido"
          value={formatMoney(totalSpent)}
          tone="mint"
        />
        <Kpi icon={<Icon name="cart3" />} label="Artículos en carrito" value={count} tone="lemon" />
        <Kpi
          icon={<Icon name="bag-heart" />}
          label="Subtotal del carrito"
          value={formatMoney(subtotal)}
          tone="sky"
        />
      </div>

      <div className="ts-dashboard-grid">
        <section className="ts-card">
          <header className="ts-card-head">
            <div className="ts-card-title">
              <span className="ts-card-icon">
                <Icon name="receipt" />
              </span>
              <div>
                <h2>Últimas compras</h2>
                <p>Los pedidos más recientes de tu cuenta.</p>
              </div>
            </div>
            <Link
              className="ts-link-arrow"
              to="/mis-compras"
              data-tooltip="Ver todos tus pedidos con su detalle"
            >
              Ver todas <Icon name="arrow-right" />
            </Link>
          </header>
          <div className="ts-card-body">
            {orders.length ? (
              <div className="ts-mini-orders">
                {orders.slice(0, 3).map((sale) => (
                  <Link
                    className="ts-mini-order"
                    to="/mis-compras"
                    key={sale.id}
                    data-tooltip={`Ver el detalle del pedido ${sale.numero}`}
                  >
                    <span className="ts-mini-order-icon">🧾</span>
                    <div>
                      <strong>{sale.numero}</strong>
                      <small>{formatDateTime(sale.fecha)}</small>
                    </div>
                    <div>
                      <strong>{formatMoney(sale.total)}</strong>
                      <small>{sale.items.length} productos</small>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="ts-inline-empty">
                <span aria-hidden="true">🎁</span>
                <div>
                  <strong>Aún no tienes compras</strong>
                  <p>Explora el catálogo y encuentra tu primer juguete favorito.</p>
                </div>
                <Button
                  to="/catalogo"
                  variant="primary"
                  size="small"
                  data-tooltip="Explorar el catálogo de juguetes"
                >
                  Ir al catálogo
                </Button>
              </div>
            )}
          </div>
        </section>

        <aside className="ts-card">
          <header className="ts-card-head">
            <div className="ts-card-title">
              <span className="ts-card-icon">
                <Icon name="person-circle" />
              </span>
              <div>
                <h2>Mi perfil</h2>
                <p>Tus datos de contacto.</p>
              </div>
            </div>
          </header>
          <div className="ts-card-body">
            <ul className="ts-profile-list">
              <li>
                <Icon name="person" />
                <span>{currentUser.nombre}</span>
              </li>
              <li>
                <Icon name="envelope" />
                <span>{currentUser.correo}</span>
              </li>
              <li>
                <Icon name="telephone" />
                <span>{currentUser.telefono || 'Sin teléfono registrado'}</span>
              </li>
              <li>
                <Icon name="geo-alt" />
                <span>{currentUser.direccion || 'Sin dirección registrada'}</span>
              </li>
            </ul>
            <Button
              to="/perfil"
              variant="outline"
              className="ts-btn-block"
              data-tooltip="Actualizar tus datos personales y de contacto"
            >
              <Icon name="pencil-square" /> Editar mi perfil
            </Button>
          </div>
        </aside>
      </div>

      {recommendations.length > 0 && (
        <section className="ts-section ts-section-tight">
          <div className="ts-section-head">
            <div>
              <span className="ts-eyebrow">Elegidos para ti</span>
              <h2>Quizás te gusten</h2>
            </div>
            <Link
              className="ts-link-arrow"
              to="/catalogo"
              data-tooltip="Ver todo el catálogo de juguetes"
            >
              Ver catálogo <Icon name="arrow-right" />
            </Link>
          </div>
          <div className="ts-product-grid">
            {recommendations.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={state.categorias.find((item) => item.id === product.categoriaId)}
                canBuy
                onAdd={handleAdd}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
