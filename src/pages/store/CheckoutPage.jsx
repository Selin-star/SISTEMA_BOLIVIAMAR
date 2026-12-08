import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDateTime } from '../../lib/auth.js'
import { formatMoney } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'

export function CheckoutPage() {
  const { currentUser } = useAuth()
  const { detailedItems, subtotal, clearCart, validateCart } = useCart()
  const { registerSale } = useInventory()
  const { showToast } = useToast()
  const [completedSale, setCompletedSale] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    nombre: currentUser?.nombre || '',
    correo: currentUser?.correo || '',
    telefono: currentUser?.telefono || '',
    direccion: currentUser?.direccion || '',
    metodoPago: 'Efectivo',
    notas: '',
  })

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  if (completedSale) {
    return (
      <div className="ts-page">
        <section className="ts-success">
          <div className="ts-success-icon" aria-hidden="true">
            🎉
          </div>
          <span className="ts-eyebrow">Pedido confirmado</span>
          <h1>¡Gracias por tu compra!</h1>
          <p>
            Tu pedido <strong>{completedSale.numero}</strong> fue registrado correctamente. Nuestro
            equipo se pondrá en contacto contigo para coordinar la entrega.
          </p>
          <div className="ts-success-card">
            <div>
              <span>Número de pedido</span>
              <strong>{completedSale.numero}</strong>
            </div>
            <div>
              <span>Fecha</span>
              <strong>{formatDateTime(completedSale.fecha)}</strong>
            </div>
            <div>
              <span>Total</span>
              <strong>{formatMoney(completedSale.total)}</strong>
            </div>
            <div>
              <span>Método de pago</span>
              <strong>{completedSale.metodoPago}</strong>
            </div>
          </div>
          <div className="ts-success-items">
            {completedSale.items.map((item) => (
              <div key={`${item.productoId}-${item.nombre}`}>
                <span>
                  {item.emoji} {item.cantidad} × {item.nombre}
                </span>
                <strong>{formatMoney(item.subtotal)}</strong>
              </div>
            ))}
          </div>
          <div className="ts-success-actions">
            <Button
              to="/mis-compras"
              variant="primary"
              data-tooltip="Consultar el historial y detalle de tus pedidos"
            >
              <Icon name="receipt" /> Ver mis compras
            </Button>
            <Button
              to="/catalogo"
              variant="outline"
              data-tooltip="Volver al catálogo para seguir comprando"
            >
              <Icon name="shop-window" /> Seguir comprando
            </Button>
          </div>
        </section>
      </div>
    )
  }

  if (!detailedItems.length) {
    return (
      <div className="ts-page">
        <EmptyState
          icon="🛒"
          title="No hay productos para finalizar"
          description="Agrega algunos juguetes al carrito antes de continuar con tu compra."
          actionLabel="Ir al catálogo"
          actionTo="/catalogo"
        />
      </div>
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (form.nombre.trim().length < 3) nextErrors.nombre = 'Ingresa el nombre de quien recibe.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.'
    }
    if (form.telefono.trim().length < 6) nextErrors.telefono = 'Ingresa un teléfono de contacto.'
    if (form.direccion.trim().length < 6) nextErrors.direccion = 'Ingresa una dirección de entrega.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const validation = validateCart()
    if (!validation.ok) {
      showToast(validation.error)
      return
    }

    setLoading(true)
    const result = registerSale({
      clienteId: currentUser.id,
      clienteNombre: form.nombre,
      clienteCorreo: form.correo,
      clienteTelefono: form.telefono,
      direccionEntrega: form.direccion,
      items: detailedItems.map((item) => ({
        productoId: item.productId,
        cantidad: item.cantidad,
      })),
      metodoPago: form.metodoPago,
      notas: form.notas,
      vendedorId: null,
      vendedorNombre: 'Tienda en línea',
    })
    setLoading(false)

    if (!result.ok) {
      showToast(result.error)
      return
    }

    clearCart()
    setCompletedSale(result.sale)
  }

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Último paso"
        title="Finalizar compra"
        subtitle="Confirma tus datos y revisa el resumen de tu pedido."
        icon={<Icon name="bag-check" />}
      />

      <div className="ts-checkout-layout">
        <form className="ts-card ts-form ts-checkout-form" onSubmit={handleSubmit} noValidate>
          <div className="ts-card-head">
            <div className="ts-card-title">
              <span className="ts-card-icon">
                <Icon name="truck" />
              </span>
              <div>
                <h2>Datos de entrega</h2>
                <p>Usaremos esta información para coordinar tu pedido.</p>
              </div>
            </div>
          </div>
          <div className="ts-card-body">
            <div className="ts-form-grid">
              <div className={`ts-field${errors.nombre ? ' has-error' : ''}`}>
                <label htmlFor="co-nombre">Nombre de quien recibe</label>
                <input
                  id="co-nombre"
                  type="text"
                  value={form.nombre}
                  data-tooltip="Escribe el nombre completo de quien recibirá el pedido"
                  onChange={update('nombre')}
                />
                {errors.nombre && <p className="ts-field-error">{errors.nombre}</p>}
              </div>
              <div className={`ts-field${errors.correo ? ' has-error' : ''}`}>
                <label htmlFor="co-correo">Correo electrónico</label>
                <input
                  id="co-correo"
                  type="email"
                  value={form.correo}
                  data-tooltip="Usaremos este correo para contactarte"
                  onChange={update('correo')}
                />
                {errors.correo && <p className="ts-field-error">{errors.correo}</p>}
              </div>
              <div className={`ts-field${errors.telefono ? ' has-error' : ''}`}>
                <label htmlFor="co-telefono">Teléfono</label>
                <input
                  id="co-telefono"
                  type="tel"
                  value={form.telefono}
                  data-tooltip="Número de contacto para coordinar la entrega"
                  onChange={update('telefono')}
                />
                {errors.telefono && <p className="ts-field-error">{errors.telefono}</p>}
              </div>
              <div className="ts-field">
                <label htmlFor="co-pago">Método de pago</label>
                <select
                  id="co-pago"
                  value={form.metodoPago}
                  data-tooltip="Elige cómo prefieres pagar tu pedido"
                  onChange={update('metodoPago')}
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Transferencia">Transferencia bancaria</option>
                  <option value="Tarjeta">Tarjeta</option>
                </select>
              </div>
              <div className={`ts-field ts-field-full${errors.direccion ? ' has-error' : ''}`}>
                <label htmlFor="co-direccion">Dirección de entrega</label>
                <input
                  id="co-direccion"
                  type="text"
                  value={form.direccion}
                  data-tooltip="Indica ciudad, zona, calle y número"
                  onChange={update('direccion')}
                  placeholder="Ciudad, zona, calle y número"
                />
                {errors.direccion && <p className="ts-field-error">{errors.direccion}</p>}
              </div>
              <div className="ts-field ts-field-full">
                <label htmlFor="co-notas">Notas para la entrega (opcional)</label>
                <textarea
                  id="co-notas"
                  rows="3"
                  value={form.notas}
                  data-tooltip="Agrega referencias, horario o detalles especiales"
                  onChange={update('notas')}
                  placeholder="Referencias, horario preferido o algún detalle especial."
                />
              </div>
            </div>
            <div className="ts-checkout-note">
              <Icon name="info-circle" />
              <span>
                El pago se coordina con nuestro equipo al confirmar el pedido. No se realizan cobros
                automáticos en línea.
              </span>
            </div>
          </div>
        </form>

        <aside className="ts-summary ts-checkout-summary">
          <h2>Tu pedido</h2>
          <div className="ts-checkout-items">
            {detailedItems.map((item) => (
              <div key={item.productId} className="ts-checkout-item">
                <ProductThumb
                  product={item.product}
                  className="ts-checkout-image"
                  decorative
                />
                <div>
                  <strong>{item.product.nombre}</strong>
                  <span>
                    {item.cantidad} × {formatMoney(item.product.precio)}
                  </span>
                </div>
                <b>{formatMoney(item.subtotal)}</b>
              </div>
            ))}
          </div>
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
            onClick={handleSubmit}
            disabled={loading}
            data-tooltip={
              loading
                ? 'Estamos registrando tu pedido'
                : 'Registrar el pedido con los datos ingresados'
            }
          >
            <Icon name={loading ? 'hourglass-split' : 'bag-check'} />
            {loading ? 'Registrando pedido…' : 'Confirmar pedido'}
          </Button>
          <Link
            className="ts-summary-back"
            to="/carrito"
            data-tooltip="Revisar o modificar los productos del carrito"
          >
            <Icon name="arrow-left" /> Volver al carrito
          </Link>
          <div className="ts-summary-status">
            <Pill tone="ok">Compra protegida</Pill>
            <span>Te contactaremos para coordinar la entrega.</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
