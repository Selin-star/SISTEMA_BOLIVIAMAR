import { useMemo, useState } from 'react'
import { useInventory } from '../../context/InventoryContext.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Modal } from '../ui/Modal.jsx'
import { ProductThumb } from '../ui/ProductThumb.jsx'

const labels = {
  entradas: { action: 'entrada', title: 'Registrar entrada', subtitle: 'Ingresa unidades al inventario.' },
  salidas: { action: 'salida', title: 'Registrar salida', subtitle: 'Retira unidades del inventario.' },
  transferencias: {
    action: 'transferencia',
    title: 'Registrar transferencia',
    subtitle: 'Mueve stock entre almacenes.',
  },
}

export function MovementFormModal({ type, onClose }) {
  const { state, registerMovement } = useInventory()
  const isTransfer = type === 'transferencias'
  const isEntry = type === 'entradas'
  const [productId, setProductId] = useState(state.productos[0]?.id || '')
  const [quantity, setQuantity] = useState(1)
  const [destinationId, setDestinationId] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const product = state.productos.find((item) => item.id === Number(productId))
  const destinations = useMemo(
    () => state.almacenes.filter((warehouse) => warehouse.id !== product?.almacenId),
    [state.almacenes, product],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const saved = registerMovement({
      type,
      productId,
      quantity,
      destinationId: isTransfer ? destinationId || destinations[0]?.id : undefined,
      note,
    })
    if (saved) onClose()
    else setError('No se pudo registrar el movimiento. Revisa la cantidad y el stock disponible.')
  }

  return (
    <Modal onClose={onClose} title={labels[type].title} subtitle={labels[type].subtitle} size="md">
      <form className="ts-form" onSubmit={handleSubmit}>
        <div className="ts-form-grid">
          <div className="ts-field ts-field-full">
            <label htmlFor="mf-producto">Producto</label>
            <select
              id="mf-producto"
              name="productoId"
              required
              value={productId}
              data-tooltip="Elige el producto que se moverá"
              onChange={(event) => {
                setProductId(event.target.value)
                setDestinationId('')
                setError('')
              }}
            >
              {state.productos.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.emoji || '🧸'} {item.codigo} · {item.nombre} (stock {item.stock})
                </option>
              ))}
            </select>
          </div>

          {product && (
            <div className="ts-movement-product-info ts-field-full">
              <ProductThumb
                product={product}
                className={`ts-product-cell-emoji ts-thumb ts-tone-${product.color || 'red'}`}
                decorative
              />
              <div>
                <strong>{product.nombre}</strong>
                <small>
                  Stock actual: {product.stock} unidades · Mínimo: {product.minimo}
                </small>
              </div>
            </div>
          )}

          <div className="ts-field">
            <label htmlFor="mf-cantidad">Cantidad</label>
            <input
              id="mf-cantidad"
              name="cantidad"
              type="number"
              min="1"
              step="1"
              required
              value={quantity}
              data-tooltip="Indica cuántas unidades se moverán"
              max={!isEntry && product ? Math.max(1, product.stock) : undefined}
              onChange={(event) => setQuantity(event.target.value)}
            />
            {!isEntry && product && (
              <p className="ts-field-hint">Disponible: {product.stock} unidades.</p>
            )}
          </div>

          {isTransfer && (
            <div className="ts-field">
              <label htmlFor="mf-destino">Almacén destino</label>
              <select
                id="mf-destino"
                name="destino"
                required
                value={destinationId}
                data-tooltip="Elige el almacén que recibirá el stock"
                onChange={(event) => setDestinationId(event.target.value)}
              >
                <option value="">Seleccionar…</option>
                {destinations.map((warehouse) => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.nombre} · {warehouse.ubicacion}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="ts-field ts-field-full">
            <label htmlFor="mf-detalle">Observaciones</label>
            <input
              id="mf-detalle"
              name="detalle"
              placeholder="Motivo o referencia del movimiento (opcional)"
              maxLength="250"
              value={note}
              data-tooltip="Agrega el motivo o una referencia del movimiento"
              onChange={(event) => setNote(event.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="ts-alert ts-alert-error" role="alert">
            <Icon name="exclamation-triangle" />
            <span>{error}</span>
          </div>
        )}

        <div className="ts-modal-actions">
          <button
            className="ts-btn ts-btn-light"
            type="button"
            onClick={onClose}
            data-tooltip="Descartar el movimiento y cerrar"
          >
            Cancelar
          </button>
          <button
            className="ts-btn ts-btn-primary"
            type="submit"
            data-tooltip={`Confirmar y registrar la ${labels[type].action}`}
          >
            <Icon name="check2" /> Registrar {labels[type].action}
          </button>
        </div>
      </form>
    </Modal>
  )
}
