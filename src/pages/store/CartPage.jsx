import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatMoney } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'

export function CartPage() {
  const { detailedItems, subtotal, count, setQuantity, removeItem, clearCart } = useCart()
  const { state } = useInventory()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [confirmClear, setConfirmClear] = useState(false)

  const handleCheckout = () => {
    if (!detailedItems.length) {
      showToast('Tu carrito está vacío')
      return
    }
    const invalid = detailedItems.find((item) => item.cantidad > item.product.stock)
    if (invalid) {
      showToast(`Ajusta la cantidad de ${invalid.product.nombre}: solo quedan ${invalid.product.stock}`)
      return
    }
    navigate('/checkout')
  }

  if (!detailedItems.length) {
    return (
      <div className="ts-page">
        <PageHeading
          eyebrow="Tu compra"
          title="Carrito de compras"
          subtitle="Los juguetes que elijas aparecerán aquí."
          icon={<Icon name="cart3" />}
        />
        <EmptyState
          icon="🛒"
          title="Tu carrito está vacío"
          description="Explora el catálogo y agrega esos juguetes que tanto te gustan. Estamos seguros de que encontrarás algo especial."
          actionLabel="Ir al catálogo"
          actionTo="/catalogo"
        />
      </div>
    )
  }

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Tu compra"
        title="Carrito de compras"
        subtitle={`${count} ${count === 1 ? 'artículo listo' : 'artículos listos'} para disfrutar.`}
        icon={<Icon name="cart3" />}
        action={
          <Button
            variant="light"
            onClick={() => setConfirmClear(true)}
            data-tooltip="Quitar todos los juguetes del carrito"
          >
            <Icon name="trash3" /> Vaciar carrito
          </Button>
        }
      />

      <div className="ts-cart-layout">
        <section className="ts-cart-list">
          {detailedItems.map((item) => {
            const category = state.categorias.find(
              (candidate) => candidate.id === item.product.categoriaId,
            )
            const overStock = item.cantidad > item.product.stock
            return (
              <article className={`ts-cart-item ts-tone-${item.product.color || 'red'}`} key={item.productId}>
                <Link
                  className="ts-cart-media"
                  to={`/producto/${item.productId}`}
                  data-tooltip={`Ver el detalle de ${item.product.nombre}`}
                >
                  <ProductThumb product={item.product} className="ts-cart-image" decorative />
                </Link>
                <div className="ts-cart-info">
                  <span className="ts-product-category">
                    {category?.icon} {category?.nombre}
                  </span>
                  <h3>
                    <Link
                      to={`/producto/${item.productId}`}
                      data-tooltip={`Ver el detalle de ${item.product.nombre}`}
                    >
                      {item.product.nombre}
                    </Link>
                  </h3>
                  <p>
                    {item.product.codigo} · {formatMoney(item.product.precio)} c/u
                  </p>
                  {overStock && (
                    <p className="ts-cart-warning">
                      <Icon name="exclamation-triangle" /> Solo quedan {item.product.stock} unidades
                    </p>
                  )}
                </div>
                <div className="ts-cart-qty">
                  <div className="ts-qty ts-qty-sm">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.productId, item.cantidad - 1)}
                      data-tooltip="Reducir la cantidad"
                      aria-label="Disminuir cantidad"
                    >
                      <Icon name="dash-lg" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={Math.max(1, item.product.stock)}
                      value={item.cantidad}
                      data-tooltip="Escribe cuántas unidades deseas"
                      onChange={(event) => setQuantity(item.productId, event.target.value)}
                      aria-label={`Cantidad de ${item.product.nombre}`}
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(item.productId, item.cantidad + 1)}
                      data-tooltip="Aumentar la cantidad"
                      aria-label="Aumentar cantidad"
                    >
                      <Icon name="plus-lg" />
                    </button>
                  </div>
                  <strong>{formatMoney(item.subtotal)}</strong>
                  <button
                    className="ts-cart-remove"
                    type="button"
                    data-tooltip={`Quitar ${item.product.nombre} del carrito`}
                    onClick={() => {
                      removeItem(item.productId)
                      showToast(`${item.product.nombre} se quitó del carrito`)
                    }}
                  >
                    <Icon name="trash3" /> Quitar
                  </button>
                </div>
              </article>
            )
          })}

          <Link
            className="ts-link-arrow ts-cart-continue"
            to="/catalogo"
            data-tooltip="Volver al catálogo para seguir eligiendo juguetes"
          >
            <Icon name="arrow-left" /> Seguir comprando
          </Link>
        </section>

        <aside className="ts-summary">
          <h2>Resumen de compra</h2>
          <div className="ts-summary-row">
            <span>Subtotal</span>
            <strong>{formatMoney(subtotal)}</strong>
          </div>
          <div className="ts-summary-row">
            <span>Envío</span>
            <span className="ts-summary-muted">A coordinar</span>
          </div>
          <div className="ts-summary-row ts-summary-total">
            <span>Total</span>
            <strong>{formatMoney(subtotal)}</strong>
          </div>
          <Button
            variant="primary"
            className="ts-btn-block"
            onClick={handleCheckout}
            data-tooltip="Continuar con los datos de envío y confirmar el pedido"
          >
            <Icon name="bag-check" /> Finalizar compra
          </Button>
          <ul className="ts-summary-perks">
            <li>
              <Icon name="shield-check" /> Compra coordinada con nuestro equipo
            </li>
            <li>
              <Icon name="truck" /> Entrega en La Paz, El Alto y Cochabamba
            </li>
            <li>
              <Icon name="headset" /> Atención personalizada
            </li>
          </ul>
        </aside>
      </div>

      {confirmClear && (
        <ConfirmModal
          title="Vaciar carrito"
          message="Se quitarán todos los juguetes de tu carrito. Esta acción no se puede deshacer."
          confirmLabel="Sí, vaciar carrito"
          onClose={() => setConfirmClear(false)}
          onConfirm={() => {
            clearCart()
            setConfirmClear(false)
            showToast('Carrito vaciado')
          }}
        />
      )}
    </div>
  )
}
