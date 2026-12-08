import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { formatDateTime } from '../../lib/auth.js'
import { formatMoney, formatNumber } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Kpi } from '../../components/ui/Kpi.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'
import { SaleDetailModal } from '../../components/admin/SaleDetailModal.jsx'

export function EmployeeDashboardPage() {
  const { currentUser } = useAuth()
  const { state, alerts, stockTotal } = useInventory()
  const [selectedSale, setSelectedSale] = useState(null)

  const allSales = useMemo(
    () => (state.ventas || []).slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha)),
    [state.ventas],
  )
  const mySales = allSales.filter((sale) => sale.vendedorId === currentUser.id)
  const myRevenue = mySales.reduce((total, sale) => total + Number(sale.total), 0)
  const today = new Date().toISOString().slice(0, 10)
  const todaySales = allSales.filter((sale) => String(sale.fecha).slice(0, 10) === today)
  const recentSales = mySales.slice(0, 5)
  const recentMovements = state.movimientos.slice(-6).reverse()

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Panel de trabajo"
        title={`Hola, ${currentUser.nombre.split(' ')[0]} 👋`}
        subtitle="Consulta el catálogo, registra ventas y mantén las existencias bajo control."
        icon={<Icon name="speedometer2" />}
        action={
          <div className="ts-head-actions">
            <Button
              to="/ventas/nueva"
              variant="primary"
              data-tooltip="Registrar una nueva venta en mostrador"
            >
              <Icon name="receipt" /> Nueva venta
            </Button>
            <Button
              to="/catalogo"
              variant="outline"
              data-tooltip="Explorar el catálogo de juguetes"
            >
              <Icon name="shop-window" /> Ver catálogo
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name="receipt" />}
          label="Mis ventas"
          value={formatNumber(mySales.length)}
          hint={formatMoney(myRevenue)}
          tone="red"
        />
        <Kpi
          icon={<Icon name="clock-history" />}
          label="Ventas de hoy"
          value={formatNumber(todaySales.length)}
          hint="Registradas en la tienda"
          tone="mint"
        />
        <Kpi
          icon={<Icon name="box-seam" />}
          label="Productos disponibles"
          value={formatNumber(state.productos.length)}
          hint={`${formatNumber(stockTotal)} unidades`}
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="bell" />}
          label="Alertas de stock"
          value={formatNumber(alerts.length)}
          hint="Requieren reposición"
          tone="sky"
        />
      </div>

      <div className="ts-dashboard-grid">
        <Card
          title="Acciones de trabajo"
          subtitle="Todo lo que necesitas para atender la tienda."
          icon={<Icon name="lightning-charge" />}
        >
          <div className="ts-quick-actions">
            <Link to="/ventas/nueva" data-tooltip="Registrar una venta y cobrar al cliente">
              <span>
                <Icon name="receipt" />
              </span>
              <div>
                <strong>Registrar venta</strong>
                <small>Agrega productos y cobra</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/entradas" data-tooltip="Registrar el ingreso de mercadería al inventario">
              <span>
                <Icon name="box-arrow-in-down" />
              </span>
              <div>
                <strong>Registrar entrada</strong>
                <small>Ingreso de mercadería</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/salidas" data-tooltip="Registrar un retiro o ajuste de existencias">
              <span>
                <Icon name="box-arrow-up-right" />
              </span>
              <div>
                <strong>Registrar salida</strong>
                <small>Ajuste de existencias</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/alertas" data-tooltip="Revisar los productos que necesitan reposición">
              <span>
                <Icon name="bell" />
              </span>
              <div>
                <strong>Revisar alertas</strong>
                <small>Productos por reponer</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
          </div>
        </Card>

        <Card
          title="Mis últimas ventas"
          subtitle="Historial de tus operaciones recientes."
          icon={<Icon name="receipt" />}
          action={
            <Link
              className="ts-link-arrow"
              to="/ventas"
              data-tooltip="Ver todas las ventas registradas"
            >
              Ver todas <Icon name="arrow-right" />
            </Link>
          }
        >
          {recentSales.length ? (
            <div className="ts-sale-list">
              {recentSales.map((sale) => (
                <button
                  className="ts-sale-row"
                  type="button"
                  key={sale.id}
                  data-tooltip={`Ver el detalle de la venta ${sale.numero}`}
                  onClick={() => setSelectedSale(sale)}
                >
                  <span className="ts-sale-row-icon">🧾</span>
                  <div>
                    <strong>{sale.numero}</strong>
                    <small>{sale.clienteNombre}</small>
                  </div>
                  <div>
                    <strong>{formatMoney(sale.total)}</strong>
                    <small>{formatDateTime(sale.fecha)}</small>
                  </div>
                  <Pill tone="ok">{sale.estado}</Pill>
                  <Icon name="eye" />
                </button>
              ))}
            </div>
          ) : (
            <div className="ts-inline-empty">
              <span aria-hidden="true">🛒</span>
              <div>
                <strong>Aún no registraste ventas</strong>
                <p>Cuando atiendas a un cliente, la venta aparecerá aquí.</p>
              </div>
              <Button
                to="/ventas/nueva"
                variant="primary"
                size="small"
                data-tooltip="Registrar una nueva venta en mostrador"
              >
                Registrar venta
              </Button>
            </div>
          )}
        </Card>
      </div>

      <div className="ts-dashboard-grid ts-dashboard-grid-wide">
        <Card
          title="Últimos movimientos de inventario"
          subtitle="Entradas, salidas y transferencias recientes."
          icon={<Icon name="arrow-left-right" />}
          action={
            <Link
              className="ts-link-arrow"
              to="/kardex"
              data-tooltip="Consultar el historial completo de movimientos"
            >
              Ver kardex <Icon name="arrow-right" />
            </Link>
          }
        >
          <div className="ts-movement-list">
            {recentMovements.map((movement) => (
              <div className="ts-movement-row" key={movement.id}>
                <span className={`ts-movement-icon ts-movement-${movement.tipo.toLowerCase()}`}>
                  <Icon
                    name={
                      movement.tipo === 'Entrada'
                        ? 'box-arrow-in-down'
                        : movement.tipo === 'Salida'
                          ? 'box-arrow-up-right'
                          : 'arrow-left-right'
                    }
                  />
                </span>
                <div>
                  <strong>{movement.tipo}</strong>
                  <small>{movement.detalle}</small>
                </div>
                <span>{movement.cantidad} u.</span>
                <small>{movement.fecha}</small>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Productos por reponer"
          subtitle="Revisa las existencias antes de la próxima venta."
          icon={<Icon name="bell" />}
          action={
            <Link
              className="ts-link-arrow"
              to="/alertas"
              data-tooltip="Ver todos los productos que necesitan reposición"
            >
              Ver todas <Icon name="arrow-right" />
            </Link>
          }
        >
          {alerts.length ? (
            <div className="ts-stock-list">
              {alerts.slice(0, 6).map((product) => (
                <div className="ts-stock-row" key={product.id}>
                  <ProductThumb product={product} className="ts-stock-emoji ts-thumb" decorative />
                  <div>
                    <strong>{product.nombre}</strong>
                    <small>{product.codigo}</small>
                  </div>
                  <div className="ts-stock-numbers">
                    <strong>{product.stock}</strong>
                    <small>mín. {product.minimo}</small>
                  </div>
                  <Pill tone={Number(product.stock) === 0 ? 'red' : 'warn'}>
                    {Number(product.stock) === 0 ? 'Agotado' : 'Bajo'}
                  </Pill>
                </div>
              ))}
            </div>
          ) : (
            <div className="ts-inline-empty">
              <span aria-hidden="true">✅</span>
              <div>
                <strong>Todo el stock está en orden</strong>
                <p>No hay productos por debajo del mínimo.</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {selectedSale && (
        <SaleDetailModal sale={selectedSale} onClose={() => setSelectedSale(null)} />
      )}
    </div>
  )
}
