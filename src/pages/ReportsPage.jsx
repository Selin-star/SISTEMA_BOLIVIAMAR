import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { SalesChart } from '../components/admin/SalesChart.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { DataTable } from '../components/ui/DataTable.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Kpi } from '../components/ui/Kpi.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { useInventory } from '../context/InventoryContext.jsx'
import { downloadProductsCsv, downloadSalesCsv } from '../lib/csv.js'
import { formatMoney, formatNumber } from '../lib/format.js'

export function ReportsPage() {
  const { state, alerts, categoryName, warehouseName } = useInventory()
  const sales = state.ventas || []

  const inventoryValue = state.productos.reduce(
    (total, product) => total + Number(product.stock) * Number(product.precio),
    0,
  )
  const totalUnits = state.productos.reduce((total, product) => total + Number(product.stock), 0)
  const revenue = sales.reduce((total, sale) => total + Number(sale.total), 0)
  const average = sales.length ? revenue / sales.length : 0
  const totalEntries = state.movimientos
    .filter((movement) => movement.tipo === 'Entrada')
    .reduce((total, movement) => total + Number(movement.cantidad), 0)
  const totalExits = state.movimientos
    .filter((movement) => movement.tipo === 'Salida')
    .reduce((total, movement) => total + Number(movement.cantidad), 0)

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
    return Array.from(map.values())
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, 5)
  }, [sales])

  const warehouseRows = state.almacenes.map((warehouse) => {
    const products = state.productos.filter((product) => product.almacenId === warehouse.id)
    const units = products.reduce((total, product) => total + Number(product.stock), 0)
    const value = products.reduce(
      (total, product) => total + Number(product.stock) * Number(product.precio),
      0,
    )
    return [
      <div className="ts-product-cell" key={`wh-${warehouse.id}`}>
        <span className="ts-product-cell-emoji ts-tone-sky">
          <Icon name="houses" />
        </span>
        <div>
          <strong>{warehouse.nombre}</strong>
          <small>{warehouse.ubicacion}</small>
        </div>
      </div>,
      <span key={`count-${warehouse.id}`}>{formatNumber(products.length)}</span>,
      <strong key={`units-${warehouse.id}`}>{formatNumber(units)} u.</strong>,
      <span key={`value-${warehouse.id}`}>{formatMoney(value)}</span>,
      <Pill key={`share-${warehouse.id}`} tone="sky">
        {inventoryValue ? Math.round((value / inventoryValue) * 100) : 0}% del total
      </Pill>,
    ]
  })

  const categoryRows = state.categorias.map((category) => {
    const products = state.productos.filter((product) => product.categoriaId === category.id)
    const units = products.reduce((total, product) => total + Number(product.stock), 0)
    return [
      <div className="ts-product-cell" key={`cat-${category.id}`}>
        <span className={`ts-product-cell-emoji ts-tone-${category.color || 'red'}`}>
          {category.icon || '🎁'}
        </span>
        <div>
          <strong>{category.nombre}</strong>
          <small>{category.descripcion || 'Sin descripción'}</small>
        </div>
      </div>,
      <span key={`count-${category.id}`}>{formatNumber(products.length)}</span>,
      <strong key={`units-${category.id}`}>{formatNumber(units)} u.</strong>,
      <span key={`value-${category.id}`}>
        {formatMoney(
          products.reduce(
            (total, product) => total + Number(product.stock) * Number(product.precio),
            0,
          ),
        )}
      </span>,
    ]
  })

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Análisis de la tienda"
        title="Reportes e indicadores"
        subtitle="Resumen de ventas, inventario y productos calculado con la información registrada en este navegador."
        icon={<Icon name="bar-chart" />}
        action={
          <div className="ts-head-actions">
            <Button
              variant="outline"
              onClick={() => downloadProductsCsv(state.productos, categoryName, warehouseName)}
              data-tooltip="Descargar el catálogo de productos en CSV"
            >
              <Icon name="download" /> Productos CSV
            </Button>
            <Button
              variant="outline"
              onClick={() => downloadSalesCsv(sales)}
              data-tooltip="Descargar el historial de ventas en CSV"
            >
              <Icon name="download" /> Ventas CSV
            </Button>
            <Button
              to="/informe"
              variant="primary"
              data-tooltip="Abrir el informe académico del proyecto"
            >
              <Icon name="journals" /> Informe académico
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name="cash-coin" />}
          label="Valor del inventario"
          value={formatMoney(inventoryValue)}
          hint={`${formatNumber(totalUnits)} unidades en stock`}
          tone="red"
        />
        <Kpi
          icon={<Icon name="graph-up-arrow" />}
          label="Ingresos por ventas"
          value={formatMoney(revenue)}
          hint={`${formatNumber(sales.length)} ventas registradas`}
          tone="mint"
        />
        <Kpi
          icon={<Icon name="receipt" />}
          label="Ticket promedio"
          value={formatMoney(average)}
          hint="Promedio por operación"
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="bell" />}
          label="Alertas de stock"
          value={formatNumber(alerts.length)}
          hint="Productos por reponer"
          tone="sky"
        />
      </div>

      <div className="ts-dashboard-grid">
        <Card
          title="Evolución de ventas"
          subtitle="Ingresos registrados durante los últimos siete días."
          icon={<Icon name="graph-up-arrow" />}
        >
          <SalesChart sales={sales} />
        </Card>

        <Card
          title="Resumen del inventario"
          subtitle="Estado general del catálogo y los movimientos."
          icon={<Icon name="clipboard-data" />}
        >
          <div className="ts-inventory-summary">
            <div>
              <span>Productos en catálogo</span>
              <strong>{formatNumber(state.productos.length)}</strong>
            </div>
            <div>
              <span>Categorías activas</span>
              <strong>{formatNumber(state.categorias.length)}</strong>
            </div>
            <div>
              <span>Unidades ingresadas</span>
              <strong>{formatNumber(totalEntries)}</strong>
            </div>
            <div>
              <span>Unidades retiradas</span>
              <strong>{formatNumber(totalExits)}</strong>
            </div>
          </div>
          <div className="ts-report-links">
            <Link
              to="/kardex"
              data-tooltip="Consultar todo el historial de movimientos"
            >
              <Icon name="journal-text" /> Ver kardex completo
            </Link>
            <Link
              to="/alertas"
              data-tooltip="Revisar los productos que necesitan reposición"
            >
              <Icon name="bell" /> Revisar alertas
            </Link>
          </div>
        </Card>
      </div>

      <div className="ts-dashboard-grid">
        <Card
          title="Resumen por almacén"
          subtitle="Distribución de productos y valor estimado."
          icon={<Icon name="houses" />}
        >
          <DataTable
            headers={['Almacén', 'Productos', 'Unidades', 'Valor', 'Participación']}
            rows={warehouseRows}
            emptyMessage="No hay almacenes registrados."
          />
        </Card>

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
                    <small>{formatNumber(product.cantidad)} unidades vendidas</small>
                  </div>
                  <b>{formatMoney(product.total)}</b>
                </li>
              ))}
            </ol>
          ) : (
            <div className="ts-inline-empty">
              <span aria-hidden="true">🛒</span>
              <div>
                <strong>Aún no hay ventas registradas</strong>
                <p>Cuando se registre la primera venta aparecerá el ranking de productos.</p>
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

      <Card
        title="Distribución por categoría"
        subtitle="Existencias y valor del inventario agrupados por categoría."
        icon={<Icon name="tags" />}
      >
        <DataTable
          headers={['Categoría', 'Productos', 'Unidades', 'Valor']}
          rows={categoryRows}
          emptyMessage="No hay categorías registradas."
        />
        <p className="ts-table-note">
          <Icon name="info-circle" /> Los reportes se calculan en tiempo real con los datos
          guardados en este navegador. Puedes exportarlos a CSV para analizarlos en una hoja de
          cálculo.
        </p>
      </Card>
    </div>
  )
}
