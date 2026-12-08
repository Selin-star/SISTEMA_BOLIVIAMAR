import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatMoney, formatNumber } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { ProductCard } from '../../components/ui/ProductCard.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'

export function ProductDetailPage() {
  const { id } = useParams()
  const { state, warehouseName } = useInventory()
  const { currentUser } = useAuth()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)

  const product = state.productos.find((item) => item.id === Number(id))
  const category = product
    ? state.categorias.find((item) => item.id === product.categoriaId)
    : null

  useEffect(() => {
    setQuantity(1)
  }, [id])

  if (!product) {
    return (
      <div className="ts-page">
        <EmptyState
          icon="🧸"
          title="Este juguete no está disponible"
          description="Puede que el producto haya sido retirado del catálogo. Explora otros juguetes disponibles."
          actionLabel="Volver al catálogo"
          actionTo="/catalogo"
        />
      </div>
    )
  }

  const stock = Number(product.stock)
  const isOut = stock <= 0
  const isLow = stock > 0 && stock <= Number(product.minimo)
  const canBuy = !currentUser || currentUser.rol === 'cliente'
  const related = state.productos
    .filter(
      (item) =>
        item.id !== product.id &&
        item.activo !== false &&
        item.categoriaId === product.categoriaId,
    )
    .slice(0, 4)

  const handleAdd = (goToCart = false) => {
    if (!currentUser) {
      showToast('Inicia sesión como cliente para agregar productos al carrito')
      navigate('/login', { state: { from: `/producto/${product.id}` } })
      return
    }
    if (currentUser.rol !== 'cliente') {
      showToast('Las compras en línea están disponibles para cuentas de cliente')
      return
    }
    const result = addItem(product.id, quantity)
    if (!result.ok) {
      showToast(result.error)
      return
    }
    showToast(`${quantity} × ${product.nombre} se agregó al carrito`)
    if (goToCart) navigate('/carrito')
  }

  return (
    <div className="ts-page">
      <nav className="ts-breadcrumb" aria-label="Ruta de navegación">
        <Link to="/inicio" data-tooltip="Volver a la página principal">
          Inicio
        </Link>
        <Icon name="chevron-right" />
        <Link to="/catalogo" data-tooltip="Explorar todos los juguetes">
          Catálogo
        </Link>
        <Icon name="chevron-right" />
        {category && (
          <>
            <Link
              to={`/catalogo?categoria=${category.id}`}
              data-tooltip={`Ver más juguetes de ${category.nombre}`}
            >
              {category.nombre}
            </Link>
            <Icon name="chevron-right" />
          </>
        )}
        <span>{product.nombre}</span>
      </nav>

      <section className={`ts-product-detail ts-tone-${product.color || 'red'}`}>
        <div className="ts-detail-visual">
          <ProductThumb product={product} className="ts-detail-image" />
          <span className="ts-detail-shape ts-detail-shape-one" aria-hidden="true" />
          <span className="ts-detail-shape ts-detail-shape-two" aria-hidden="true" />
          {product.destacado && <span className="ts-detail-flag">★ Producto destacado</span>}
          {isOut && <span className="ts-detail-out">Agotado</span>}
        </div>

        <div className="ts-detail-info">
          <div className="ts-detail-tags">
            <Pill tone="red">{category?.icon} {category?.nombre || 'Juguetes'}</Pill>
            {isLow && <Pill tone="warn">Últimas unidades</Pill>}
            {!isOut && !isLow && <Pill tone="ok">Disponible</Pill>}
            {isOut && <Pill tone="neutral">Sin stock</Pill>}
          </div>

          <h1>{product.nombre}</h1>
          <p className="ts-detail-code">
            Código {product.codigo} {product.marca ? `· ${product.marca}` : ''}
          </p>

          <div className="ts-detail-price">
            <strong>{formatMoney(product.precio)}</strong>
            <span>{isOut ? 'Producto agotado' : `${formatNumber(stock)} unidades disponibles`}</span>
          </div>

          <p className="ts-detail-description">
            {product.descripcion ||
              'Un juguete pensado para estimular la imaginación, la creatividad y el juego en familia.'}
          </p>

          <div className="ts-detail-features">
            <div>
              <span>
                <Icon name="person-hearts" />
              </span>
              <div>
                <small>Edad recomendada</small>
                <strong>{product.edad || 'Todas las edades'}</strong>
              </div>
            </div>
            <div>
              <span>
                <Icon name="award" />
              </span>
              <div>
                <small>Marca</small>
                <strong>{product.marca || 'BOLIVIAMAR'}</strong>
              </div>
            </div>
            <div>
              <span>
                <Icon name="geo-alt" />
              </span>
              <div>
                <small>Disponible en</small>
                <strong>{warehouseName(product.almacenId)}</strong>
              </div>
            </div>
            <div>
              <span>
                <Icon name="box-seam" />
              </span>
              <div>
                <small>Código</small>
                <strong>{product.codigo}</strong>
              </div>
            </div>
          </div>

          {currentUser && currentUser.rol !== 'cliente' ? (
            <div className="ts-detail-actions">
              <Button
                to="/productos"
                variant="primary"
                data-tooltip="Abrir la gestión de productos del inventario"
              >
                <Icon name="sliders" /> Gestionar producto
              </Button>
              <Button
                to="/ventas/nueva"
                variant="outline"
                data-tooltip="Registrar una venta con este producto"
              >
                <Icon name="receipt" /> Registrar venta
              </Button>
            </div>
          ) : (
            <div className="ts-detail-buy">
              <div className="ts-qty">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  disabled={quantity <= 1 || isOut}
                  data-tooltip="Reducir la cantidad"
                  aria-label="Disminuir cantidad"
                >
                  <Icon name="dash-lg" />
                </button>
                <input
                  type="number"
                  min="1"
                  max={Math.max(1, stock)}
                  value={quantity}
                  data-tooltip="Escribe cuántas unidades deseas"
                  onChange={(event) => {
                    const next = Number(event.target.value)
                    setQuantity(
                      Number.isFinite(next)
                        ? Math.min(Math.max(1, Math.floor(next)), Math.max(1, stock))
                        : 1,
                    )
                  }}
                  aria-label="Cantidad"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.min(Math.max(1, stock), value + 1))}
                  disabled={quantity >= stock || isOut}
                  data-tooltip="Aumentar la cantidad"
                  aria-label="Aumentar cantidad"
                >
                  <Icon name="plus-lg" />
                </button>
              </div>
              <Button
                variant="primary"
                onClick={() => handleAdd(false)}
                disabled={isOut || !canBuy}
                data-tooltip={
                  isOut ? 'Este producto está agotado' : 'Agregar este juguete a tu carrito'
                }
              >
                <Icon name="bag-plus" /> Agregar al carrito
              </Button>
              <Button
                variant="outline"
                onClick={() => handleAdd(true)}
                disabled={isOut || !canBuy}
                data-tooltip={
                  isOut ? 'Este producto está agotado' : 'Agregar y pasar directo al carrito'
                }
              >
                <Icon name="lightning-charge" /> Comprar ahora
              </Button>
            </div>
          )}

          <div className="ts-detail-note">
            <Icon name="shield-check" />
            <span>
              Compra coordinada con nuestro equipo. Consulta disponibilidad y entrega al confirmar
              tu pedido.
            </span>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ts-section ts-section-tight">
          <div className="ts-section-head">
            <div>
              <span className="ts-eyebrow">También te puede gustar</span>
              <h2>Juguetes relacionados</h2>
            </div>
            <Link
              className="ts-link-arrow"
              to={`/catalogo?categoria=${product.categoriaId}`}
              data-tooltip={`Ver todos los juguetes de ${category?.nombre || 'esta categoría'}`}
            >
              Ver categoría <Icon name="arrow-right" />
            </Link>
          </div>
          <div className="ts-product-grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                category={category}
                canBuy={canBuy}
                onAdd={(selected) => {
                  if (!currentUser) {
                    showToast('Inicia sesión como cliente para agregar productos al carrito')
                    navigate('/login', { state: { from: `/producto/${selected.id}` } })
                    return
                  }
                  if (currentUser.rol !== 'cliente') {
                    showToast('Las compras en línea están disponibles para cuentas de cliente')
                    return
                  }
                  const result = addItem(selected.id, 1)
                  if (result.ok) showToast(`${selected.nombre} se agregó al carrito`)
                  else showToast(result.error)
                }}
                manageLink={Boolean(currentUser && currentUser.rol !== 'cliente')}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
