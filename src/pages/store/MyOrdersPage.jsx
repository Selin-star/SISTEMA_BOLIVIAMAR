import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { formatDateTime } from '../../lib/auth.js'
import { formatMoney } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Kpi } from '../../components/ui/Kpi.jsx'
import { Modal } from '../../components/ui/Modal.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'

export function MyOrdersPage() {
  const { currentUser } = useAuth()
  const { state } = useInventory()
  const [selected, setSelected] = useState(null)

  const orders = useMemo(
    () =>
      (state.ventas || [])
        .filter((sale) => sale.clienteId === currentUser?.id)
        .slice()
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha)),
    [state.ventas, currentUser],
  )

  const totalSpent = orders.reduce((total, sale) => total + Number(sale.total), 0)
  const totalItems = orders.reduce(
    (total, sale) => total + sale.items.reduce((sum, item) => sum + Number(item.cantidad), 0),
    0,
  )

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Mi historial"
        title="Mis compras"
        subtitle="Consulta el detalle de todos los pedidos que realizaste en BOLIVIAMAR."
        icon={<Icon name="receipt" />}
        action={
          <Button
            to="/catalogo"
            variant="primary"
            data-tooltip="Volver al catálogo para seguir comprando"
          >
            <Icon name="shop-window" /> Seguir comprando
          </Button>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-3">
        <Kpi icon={<Icon name="receipt" />} label="Pedidos realizados" value={orders.length} tone="red" />
        <Kpi
          icon={<Icon name="cash-coin" />}
          label="Total invertido"
          value={formatMoney(totalSpent)}
          tone="mint"
        />
        <Kpi
          icon={<Icon name="gift" />}
          label="Juguetes comprados"
          value={totalItems}
          tone="lemon"
        />
      </div>

      {orders.length ? (
        <div className="ts-orders">
          {orders.map((sale) => (
            <article className="ts-order-card" key={sale.id}>
              <div className="ts-order-head">
                <div>
                  <span className="ts-order-number">{sale.numero}</span>
                  <h3>{formatDateTime(sale.fecha)}</h3>
                </div>
                <Pill tone={sale.estado === 'Completada' ? 'ok' : 'warn'}>{sale.estado}</Pill>
              </div>
              <div className="ts-order-items">
                {sale.items.map((item) => (
                  <div key={`${sale.id}-${item.productoId}`} className="ts-order-item">
                    <ProductThumb product={item} className="ts-order-image" decorative />
                    <div>
                      <strong>{item.nombre}</strong>
                      <small>
                        {item.cantidad} × {formatMoney(item.precio)}
                      </small>
                    </div>
                    <b>{formatMoney(item.subtotal)}</b>
                  </div>
                ))}
              </div>
              <div className="ts-order-foot">
                <div>
                  <span>Total del pedido</span>
                  <strong>{formatMoney(sale.total)}</strong>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelected(sale)}
                  data-tooltip={`Ver el detalle completo del pedido ${sale.numero}`}
                >
                  <Icon name="eye" /> Ver detalle
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon="🎁"
          title="Aún no tienes compras registradas"
          description="Cuando realices tu primer pedido, aparecerá aquí con todos sus detalles."
          actionLabel="Explorar catálogo"
          actionTo="/catalogo"
        />
      )}

      {selected && (
        <Modal
          onClose={() => setSelected(null)}
          title={`Pedido ${selected.numero}`}
          subtitle={formatDateTime(selected.fecha)}
          size="md"
        >
          <div className="ts-order-detail">
            <div className="ts-order-detail-grid">
              <div>
                <span>Estado</span>
                <strong>{selected.estado}</strong>
              </div>
              <div>
                <span>Método de pago</span>
                <strong>{selected.metodoPago}</strong>
              </div>
              <div>
                <span>Entrega</span>
                <strong>{selected.direccionEntrega || 'A coordinar'}</strong>
              </div>
              <div>
                <span>Atendido por</span>
                <strong>{selected.vendedorNombre}</strong>
              </div>
            </div>
            <div className="ts-order-detail-items">
              {selected.items.map((item) => (
                <div key={`${selected.id}-${item.productoId}`}>
                  <span>
                    {item.emoji} {item.cantidad} × {item.nombre}
                  </span>
                  <strong>{formatMoney(item.subtotal)}</strong>
                </div>
              ))}
            </div>
            {selected.notas && (
              <div className="ts-order-note">
                <Icon name="chat-left-text" /> {selected.notas}
              </div>
            )}
            <div className="ts-order-detail-total">
              <span>Total</span>
              <strong>{formatMoney(selected.total)}</strong>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
