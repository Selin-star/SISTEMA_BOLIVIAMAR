import { formatDateTime } from '../../lib/auth.js'
import { formatMoney } from '../../lib/format.js'
import { Icon } from '../ui/Icon.jsx'
import { Modal } from '../ui/Modal.jsx'
import { Pill } from '../ui/Pill.jsx'
import { ProductThumb } from '../ui/ProductThumb.jsx'

export function SaleDetailModal({ sale, onClose }) {
  if (!sale) return null

  return (
    <Modal
      onClose={onClose}
      title={`Venta ${sale.numero}`}
      subtitle={formatDateTime(sale.fecha)}
      size="md"
    >
      <div className="ts-sale-detail">
        <div className="ts-sale-detail-head">
          <div>
            <span>Cliente</span>
            <strong>{sale.clienteNombre}</strong>
            {sale.clienteCorreo && <small>{sale.clienteCorreo}</small>}
            {sale.clienteTelefono && <small>{sale.clienteTelefono}</small>}
          </div>
          <div>
            <span>Vendedor</span>
            <strong>{sale.vendedorNombre}</strong>
            <small>{sale.metodoPago}</small>
          </div>
          <div>
            <span>Estado</span>
            <Pill tone={sale.estado === 'Completada' ? 'ok' : 'warn'}>{sale.estado}</Pill>
          </div>
        </div>

        <div className="ts-sale-items">
          {sale.items.map((item) => (
            <div className="ts-sale-item" key={`${sale.id}-${item.productoId}-${item.nombre}`}>
              <ProductThumb product={item} className="ts-sale-emoji ts-thumb" decorative />
              <div>
                <strong>{item.nombre}</strong>
                <small>
                  {item.codigo} · {item.cantidad} × {formatMoney(item.precio)}
                </small>
              </div>
              <b>{formatMoney(item.subtotal)}</b>
            </div>
          ))}
        </div>

        {sale.direccionEntrega && (
          <p className="ts-sale-address">
            <Icon name="geo-alt" /> <strong>Entrega:</strong> {sale.direccionEntrega}
          </p>
        )}
        {sale.notas && (
          <p className="ts-sale-note">
            <Icon name="chat-left-text" /> <strong>Notas:</strong> {sale.notas}
          </p>
        )}

        <div className="ts-sale-totals">
          <div>
            <span>Subtotal</span>
            <strong>{formatMoney(sale.subtotal)}</strong>
          </div>
          {Number(sale.descuento) > 0 && (
            <div>
              <span>Descuento</span>
              <strong>-{formatMoney(sale.descuento)}</strong>
            </div>
          )}
          <div className="ts-sale-total">
            <span>Total</span>
            <strong>{formatMoney(sale.total)}</strong>
          </div>
        </div>
      </div>
    </Modal>
  )
}
