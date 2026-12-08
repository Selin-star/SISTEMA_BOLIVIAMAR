import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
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

export function NewSalePage() {
  const { currentUser, users } = useAuth()
  const { state, registerSale } = useInventory()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [clientId, setClientId] = useState('guest')
  const [guestName, setGuestName] = useState('Cliente ocasional')
  const [guestPhone, setGuestPhone] = useState('')
  const [items, setItems] = useState([])
  const [metodoPago, setMetodoPago] = useState('Efectivo')
  const [notas, setNotas] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [completedSale, setCompletedSale] = useState(null)

  const clients = users.filter((user) => user.rol === 'cliente' && user.estado === 'activo')
  const products = state.productos.filter((product) => product.activo !== false)

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return products.slice(0, 12)
    return products.filter((product) =>
      [product.nombre, product.codigo, product.marca, product.emoji]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term)),
    )
  }, [products, search])

  const detailedItems = items
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId)
      if (!product) return null
      return { ...item, product, subtotal: Number(product.precio) * Number(item.cantidad) }
    })
    .filter(Boolean)

  const total = detailedItems.reduce((sum, item) => sum + item.subtotal, 0)

  const addProduct = (product) => {
    const current = items.find((item) => item.productId === product.id)
    const currentQty = current?.cantidad || 0
    if (currentQty + 1 > Number(product.stock)) {
      showToast(`Solo hay ${product.stock} unidades de ${product.nombre}`)
      return
    }
    if (current) {
      setItems((previous) =>
        previous.map((item) =>
          item.productId === product.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        ),
      )
    } else {
      setItems((previous) => [...previous, { productId: product.id, cantidad: 1 }])
    }
    setErrors((currentErrors) => ({ ...currentErrors, items: '' }))
  }

  const setQuantity = (productId, quantity) => {
    const product = products.find((candidate) => candidate.id === productId)
    const amount = Number(quantity)
    if (!product || !Number.isFinite(amount)) return
    if (amount <= 0) {
      setItems((previous) => previous.filter((item) => item.productId !== productId))
      return
    }
    const safe = Math.min(Math.max(1, Math.floor(amount)), Math.max(1, Number(product.stock)))
    setItems((previous) =>
      previous.map((item) => (item.productId === productId ? { ...item, cantidad: safe } : item)),
    )
  }

  const removeItem = (productId) => {
    setItems((previous) => previous.filter((item) => item.productId !== productId))
  }

  const handleSubmit = () => {
    const nextErrors = {}
    if (!detailedItems.length) nextErrors.items = 'Agrega al menos un producto a la venta.'
    if (clientId === 'guest' && guestName.trim().length < 3) {
      nextErrors.client = 'Ingresa el nombre del cliente ocasional.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const client = clients.find((user) => user.id === Number(clientId))
    setLoading(true)
    const result = registerSale({
      clienteId: client?.id || null,
      clienteNombre: client?.nombre || guestName,
      clienteCorreo: client?.correo || '',
      clienteTelefono: client?.telefono || guestPhone,
      direccionEntrega: client?.direccion || 'Tienda',
      items: detailedItems.map((item) => ({
        productoId: item.productId,
        cantidad: item.cantidad,
      })),
      metodoPago,
      notas,
      vendedorId: currentUser.id,
      vendedorNombre: currentUser.nombre,
    })
    setLoading(false)

    if (!result.ok) {
      showToast(result.error)
      return
    }

    setCompletedSale(result.sale)
    setItems([])
    setNotas('')
    setSearch('')
    setGuestName('Cliente ocasional')
    setGuestPhone('')
    setClientId('guest')
  }

  if (completedSale) {
    return (
      <div className="ts-page">
        <section className="ts-success">
          <div className="ts-success-icon" aria-hidden="true">
            ✅
          </div>
          <span className="ts-eyebrow">Venta registrada</span>
          <h1>Venta {completedSale.numero} completada</h1>
          <p>
            El stock se actualizó automáticamente y la operación quedó registrada en el historial de
            ventas y en el kardex.
          </p>
          <div className="ts-success-card">
            <div>
              <span>Cliente</span>
              <strong>{completedSale.clienteNombre}</strong>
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
              <span>Pago</span>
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
              variant="primary"
              onClick={() => setCompletedSale(null)}
              data-tooltip="Comenzar una nueva venta en mostrador"
            >
              <Icon name="plus-lg" /> Registrar otra venta
            </Button>
            <Button
              to="/ventas"
              variant="outline"
              data-tooltip="Consultar el historial completo de ventas"
            >
              <Icon name="receipt" /> Ver historial
            </Button>
            <Button
              to={currentUser.rol === 'admin' ? '/admin' : '/empleado'}
              variant="light"
              data-tooltip="Volver al panel principal de tu rol"
            >
              <Icon name="speedometer2" /> Ir al panel
            </Button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Punto de venta"
        title="Registrar venta"
        subtitle="Selecciona los productos, el cliente y el método de pago para completar la operación."
        icon={<Icon name="receipt" />}
        action={
          <Button
            variant="light"
            onClick={() => navigate('/ventas')}
            data-tooltip="Cancelar y volver al historial de ventas"
          >
            <Icon name="arrow-left" /> Volver a ventas
          </Button>
        }
      />

      <div className="ts-pos-layout">
        <section className="ts-pos-products">
          <div className="ts-card">
            <header className="ts-card-head">
              <div className="ts-card-title">
                <span className="ts-card-icon">
                  <Icon name="search" />
                </span>
                <div>
                  <h2>Productos</h2>
                  <p>Busca por nombre, código o marca y agrega a la venta.</p>
                </div>
              </div>
            </header>
            <div className="ts-card-body">
              <div className="ts-input-icon ts-pos-search">
                <Icon name="search" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar juguete…"
                  data-tooltip="Busca por nombre, código o marca del juguete"
                  aria-label="Buscar producto para vender"
                />
              </div>

              {filteredProducts.length ? (
                <div className="ts-pos-grid">
                  {filteredProducts.map((product) => {
                    const inCart = items.find((item) => item.productId === product.id)?.cantidad || 0
                    const available = Number(product.stock) - inCart
                    return (
                      <button
                        className={`ts-pos-product ts-tone-${product.color || 'red'}`}
                        type="button"
                        key={product.id}
                        onClick={() => addProduct(product)}
                        disabled={available <= 0}
                        data-tooltip={
                          available <= 0
                            ? `${product.nombre} no tiene stock disponible`
                            : `Agregar ${product.nombre} a la venta`
                        }
                      >
                        <ProductThumb
                          product={product}
                          className="ts-pos-emoji ts-thumb"
                          decorative
                        />
                        <div>
                          <strong>{product.nombre}</strong>
                          <small>
                            {formatMoney(product.precio)} · stock {product.stock}
                          </small>
                        </div>
                        <span className="ts-pos-add">
                          <Icon name={available <= 0 ? 'x-lg' : 'plus-lg'} />
                        </span>
                        {inCart > 0 && <span className="ts-pos-badge">{inCart}</span>}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <p className="ts-muted">No se encontraron productos con esa búsqueda.</p>
              )}
            </div>
          </div>

          <div className="ts-card">
            <header className="ts-card-head">
              <div className="ts-card-title">
                <span className="ts-card-icon">
                  <Icon name="cart3" />
                </span>
                <div>
                  <h2>Detalle de la venta</h2>
                  <p>Ajusta las cantidades antes de confirmar.</p>
                </div>
              </div>
            </header>
            <div className="ts-card-body">
              {detailedItems.length ? (
                <div className="ts-pos-lines">
                  {detailedItems.map((item) => (
                    <div className="ts-pos-line" key={item.productId}>
                      <ProductThumb
                        product={item.product}
                        className="ts-pos-line-emoji ts-thumb"
                        decorative
                      />
                      <div className="ts-pos-line-info">
                        <strong>{item.product.nombre}</strong>
                        <small>
                          {item.product.codigo} · {formatMoney(item.product.precio)} c/u
                        </small>
                      </div>
                      <div className="ts-qty ts-qty-sm">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.productId, item.cantidad - 1)}
                          data-tooltip="Reducir la cantidad"
                          aria-label="Disminuir"
                        >
                          <Icon name="dash-lg" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max={item.product.stock}
                          value={item.cantidad}
                          data-tooltip="Escribe la cantidad vendida"
                          onChange={(event) => setQuantity(item.productId, event.target.value)}
                          aria-label={`Cantidad de ${item.product.nombre}`}
                        />
                        <button
                          type="button"
                          onClick={() => setQuantity(item.productId, item.cantidad + 1)}
                          data-tooltip="Aumentar la cantidad"
                          aria-label="Aumentar"
                        >
                          <Icon name="plus-lg" />
                        </button>
                      </div>
                      <strong className="ts-pos-line-total">{formatMoney(item.subtotal)}</strong>
                      <button
                        className="ts-icon-btn ts-icon-btn-danger"
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        data-tooltip={`Quitar ${item.product.nombre} de la venta`}
                        aria-label={`Quitar ${item.product.nombre}`}
                      >
                        <Icon name="trash3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon="🛒"
                  title="La venta está vacía"
                  description="Agrega productos desde el buscador para comenzar a registrar la venta."
                />
              )}
              {errors.items && <p className="ts-field-error">{errors.items}</p>}
            </div>
          </div>
        </section>

        <aside className="ts-pos-summary">
          <div className="ts-card">
            <header className="ts-card-head">
              <div className="ts-card-title">
                <span className="ts-card-icon">
                  <Icon name="person-circle" />
                </span>
                <div>
                  <h2>Cliente y pago</h2>
                  <p>Datos de la operación.</p>
                </div>
              </div>
            </header>
            <div className="ts-card-body">
              <div className={`ts-field${errors.client ? ' has-error' : ''}`}>
                <label htmlFor="pos-cliente">Cliente</label>
                <select
                  id="pos-cliente"
                  value={clientId}
                  data-tooltip="Elige un cliente registrado o un cliente ocasional"
                  onChange={(event) => {
                    setClientId(event.target.value)
                    setErrors((current) => ({ ...current, client: '' }))
                  }}
                >
                  <option value="guest">Cliente ocasional</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.nombre} · {client.correo}
                    </option>
                  ))}
                </select>
              </div>
              {clientId === 'guest' && (
                <>
                  <div className={`ts-field${errors.client ? ' has-error' : ''}`}>
                    <label htmlFor="pos-guest">Nombre del cliente</label>
                    <input
                      id="pos-guest"
                      type="text"
                      value={guestName}
                      data-tooltip="Escribe el nombre del cliente ocasional"
                      onChange={(event) => {
                        setGuestName(event.target.value)
                        setErrors((current) => ({ ...current, client: '' }))
                      }}
                    />
                    {errors.client && <p className="ts-field-error">{errors.client}</p>}
                  </div>
                  <div className="ts-field">
                    <label htmlFor="pos-phone">Teléfono (opcional)</label>
                    <input
                      id="pos-phone"
                      type="tel"
                      value={guestPhone}
                      data-tooltip="Teléfono de contacto para coordinar la entrega"
                      onChange={(event) => setGuestPhone(event.target.value)}
                      placeholder="Para coordinar la entrega"
                    />
                  </div>
                </>
              )}
              <div className="ts-field">
                <label htmlFor="pos-pago">Método de pago</label>
                <select
                  id="pos-pago"
                  value={metodoPago}
                  data-tooltip="Selecciona el método de pago de la venta"
                  onChange={(event) => setMetodoPago(event.target.value)}
                >
                  <option value="Efectivo">Efectivo</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Tarjeta">Tarjeta</option>
                </select>
              </div>
              <div className="ts-field">
                <label htmlFor="pos-notas">Notas (opcional)</label>
                <textarea
                  id="pos-notas"
                  rows="2"
                  value={notas}
                  data-tooltip="Agrega observaciones o detalles de la venta"
                  onChange={(event) => setNotas(event.target.value)}
                  placeholder="Observaciones de la venta"
                />
              </div>
            </div>
          </div>

          <div className="ts-summary ts-pos-total">
            <h2>Resumen</h2>
            <div className="ts-summary-row">
              <span>Artículos</span>
              <strong>{detailedItems.reduce((sum, item) => sum + item.cantidad, 0)}</strong>
            </div>
            <div className="ts-summary-row">
              <span>Subtotal</span>
              <strong>{formatMoney(total)}</strong>
            </div>
            <div className="ts-summary-row ts-summary-total">
              <span>Total a cobrar</span>
              <strong>{formatMoney(total)}</strong>
            </div>
            <Button
              variant="primary"
              className="ts-btn-block"
              onClick={handleSubmit}
              disabled={loading || !detailedItems.length}
              data-tooltip={
                loading
                  ? 'Estamos registrando la venta'
                  : !detailedItems.length
                    ? 'Agrega al menos un producto para confirmar'
                    : 'Registrar la venta y descontar el stock'
              }
            >
              <Icon name={loading ? 'hourglass-split' : 'bag-check'} />
              {loading ? 'Registrando…' : 'Confirmar venta'}
            </Button>
            <div className="ts-summary-status">
              <Pill tone="ok">Stock validado</Pill>
              <span>La venta descuenta existencias automáticamente.</span>
            </div>
            <Link
              className="ts-summary-back"
              to="/ventas"
              data-tooltip="Cancelar la venta y volver al historial"
            >
              <Icon name="arrow-left" /> Cancelar y volver
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
