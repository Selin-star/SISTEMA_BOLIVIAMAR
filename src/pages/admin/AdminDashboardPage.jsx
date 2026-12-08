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
import { SalesChart } from '../../components/admin/SalesChart.jsx'

export function AdminDashboardPage() {
  const { currentUser, users } = useAuth()
  const { state, alerts, stockTotal } = useInventory()
  const [selectedSale, setSelectedSale] = useState(null)

  const sales = useMemo(
    () => (state.ventas || []).slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha)),
    [state.ventas],
  )

  const now = new Date()
  const monthSales = sales.filter((sale) => {
    const date = new Date(sale.fecha)
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  })
  const todaySales = sales.filter(
    (sale) => String(sale.fecha).slice(0, 10) === now.toISOString().slice(0, 10),
  )
  const revenue = sales.reduce((total, sale) => total + Number(sale.total), 0)
  const monthRevenue = monthSales.reduce((total, sale) => total + Number(sale.total), 0)
  const activeUsers = users.filter((user) => user.estado === 'activo')
  const clients = activeUsers.filter((user) => user.rol === 'cliente')
  const employees = activeUsers.filter((user) => user.rol === 'empleado')
  const inventoryValue = state.productos.reduce(
    (total, product) => total + Number(product.stock) * Number(product.precio),
    0,
  )

  const topProducts = useMemo(() => {
    const map = new Map()
    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        const current = map.get(item.productoId) || {
          productoId: item.productoId,
          nombre: item.nombre,
          codigo: item.codigo,
          emoji: item.emoji || '🧸',
          cantidad: 0,
          total: 0,
        }
        current.cantidad += Number(item.cantidad)
        current.total += Number(item.subtotal)
        map.set(item.productoId, current)
      })
    })
    return Array.from(map.values()).sort((a, b) => b.cantidad - a.cantidad).slice(0, 5)
  }, [sales])

  const recentSales = sales.slice(0, 5)

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Administración general"
        title={`Hola, ${currentUser.nombre.split(' ')[0]} 👋`}
        subtitle="Este es el resumen de la juguetería: ventas, inventario y usuarios en un solo lugar."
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
              to="/admin/usuarios"
              variant="outline"
              data-tooltip="Crear o administrar cuentas de usuario"
            >
              <Icon name="person-plus" /> Nuevo usuario
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name="cash-coin" />}
          label="Ingresos del mes"
          value={formatMoney(monthRevenue)}
          hint={`${monthSales.length} ventas este mes`}
          tone="red"
        />
        <Kpi
          icon={<Icon name="receipt" />}
          label="Ventas totales"
          value={formatNumber(sales.length)}
          hint={`${todaySales.length} registradas hoy`}
          tone="mint"
        />
        <Kpi
          icon={<Icon name="boxes" />}
          label="Juguetes en catálogo"
          value={formatNumber(state.productos.length)}
          hint={`${formatNumber(stockTotal)} unidades en stock`}
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="people" />}
          label="Usuarios activos"
          value={formatNumber(activeUsers.length)}
          hint={`${clients.length} clientes · ${employees.length} empleados`}
          tone="sky"
        />
      </div>

      <div className="ts-dashboard-grid">
        <Card
          title="Evolución de ventas"
          subtitle="Ingresos registrados durante la última semana."
          icon={<Icon name="graph-up-arrow" />}
        >
          <SalesChart sales={sales} />
        </Card>

        <Card
          title="Acciones rápidas"
          subtitle="Atajos para las tareas más frecuentes."
          icon={<Icon name="lightning-charge" />}
        >
          <div className="ts-quick-actions">
            <Link to="/ventas/nueva" data-tooltip="Registrar una venta en mostrador">
              <span>
                <Icon name="receipt" />
              </span>
              <div>
                <strong>Registrar venta</strong>
                <small>Atención en mostrador</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/productos" data-tooltip="Agregar, editar y consultar juguetes">
              <span>
                <Icon name="box-seam" />
              </span>
              <div>
                <strong>Gestionar productos</strong>
                <small>Catálogo y existencias</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/admin/usuarios" data-tooltip="Administrar cuentas, roles y accesos">
              <span>
                <Icon name="people" />
              </span>
              <div>
                <strong>Administrar usuarios</strong>
                <small>Empleados y clientes</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
            <Link to="/reportes" data-tooltip="Consultar indicadores y reportes de la tienda">
              <span>
                <Icon name="bar-chart" />
              </span>
              <div>
                <strong>Ver reportes</strong>
                <small>Indicadores y exportación</small>
              </div>
              <Icon name="chevron-right" />
            </Link>
          </div>
        </Card>
      </div>

      <div className="ts-dashboard-grid ts-dashboard-grid-wide">
        <Card
          title="Últimas ventas"
          subtitle="Movimientos recientes de la tienda."
          icon={<Icon name="clock-history" />}
          action={
            <Link
              className="ts-link-arrow"
              to="/ventas"
              data-tooltip="Ver el historial completo de ventas"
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
                  <Pill tone={sale.estado === 'Completada' ? 'ok' : 'warn'}>{sale.estado}</Pill>
                  <Icon name="eye" />
                </button>
              ))}
            </div>
          ) : (
            <p className="ts-muted">Todavía no hay ventas registradas.</p>
          )}
        </Card>

        <Card
          title="Stock por reponer"
          subtitle="Productos en o por debajo del mínimo."
          icon={<Icon name="bell" />}
          action={
            <Link
              className="ts-link-arrow"
              to="/alertas"
              data-tooltip="Ver todos los productos que necesitan reposición"
            >
              Ver alertas <Icon name="arrow-right" />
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

      <div className="ts-dashboard-grid">
        <Card
          title="Productos más vendidos"
          subtitle="Ranking por unidades vendidas."
          icon={<Icon name="trophy" />}
        >
          {topProducts.length ? (
            <ol className="ts-ranking">
              {topProducts.map((product, index) => (
                <li key={product.productoId}>
                  <span className="ts-ranking-position">{index + 1}</span>
                  <ProductThumb product={product} className="ts-ranking-image" decorative />
                  <div>
                    <strong>{product.nombre}</strong>
                    <small>{product.cantidad} unidades vendidas</small>
                  </div>
                  <b>{formatMoney(product.total)}</b>
                </li>
              ))}
            </ol>
          ) : (
            <p className="ts-muted">Aún no hay productos vendidos.</p>
          )}
        </Card>

        <Card
          title="Resumen del inventario"
          subtitle="Valor estimado y estado general."
          icon={<Icon name="clipboard-data" />}
        >
          <div className="ts-inventory-summary">
            <div>
              <span>Valor del inventario</span>
              <strong>{formatMoney(inventoryValue)}</strong>
            </div>
            <div>
              <span>Unidades disponibles</span>
              <strong>{formatNumber(stockTotal)}</strong>
            </div>
            <div>
              <span>Productos con alerta</span>
              <strong>{formatNumber(alerts.length)}</strong>
            </div>
            <div>
              <span>Categorías activas</span>
              <strong>{formatNumber(state.categorias.length)}</strong>
            </div>
          </div>
          <Button
            to="/reportes"
            variant="outline"
            className="ts-btn-block"
            data-tooltip="Abrir los reportes completos de la tienda"
          >
            <Icon name="bar-chart" /> Abrir reportes completos
          </Button>
        </Card>
      </div>

      {selectedSale && (
        <SaleDetailModal sale={selectedSale} onClose={() => setSelectedSale(null)} />
      )}
    </div>
  )
}
