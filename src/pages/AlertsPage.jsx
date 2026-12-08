import { useMemo, useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { DataTable } from '../components/ui/DataTable.jsx'
import { EmptyState } from '../components/ui/EmptyState.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Kpi } from '../components/ui/Kpi.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { useInventory } from '../context/InventoryContext.jsx'
import { formatMoney, formatNumber } from '../lib/format.js'

export function AlertsPage() {
  const { alerts, categoryName, warehouseName } = useInventory()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return alerts
    return alerts.filter((product) =>
      [product.nombre, product.codigo, product.marca, categoryName(product.categoriaId)]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term)),
    )
  }, [alerts, categoryName, search])

  const outOfStock = alerts.filter((product) => Number(product.stock) <= 0).length
  const missingUnits = alerts.reduce(
    (total, product) => total + Math.max(0, Number(product.minimo) - Number(product.stock)),
    0,
  )
  const alertValue = alerts.reduce(
    (total, product) =>
      total + Math.max(0, Number(product.minimo) - Number(product.stock)) * Number(product.precio),
    0,
  )

  const rows = filtered.map((product) => [
    <div className="ts-product-cell" key={`product-${product.id}`}>
      <ProductThumb
        product={product}
        className={`ts-product-cell-emoji ts-thumb ts-tone-${product.color || 'red'}`}
        decorative
      />
      <div>
        <strong>{product.nombre}</strong>
        <small>
          {product.codigo} · {product.marca || 'BOLIVIAMAR'}
        </small>
      </div>
    </div>,
    <span key={`category-${product.id}`}>{categoryName(product.categoriaId)}</span>,
    <span key={`warehouse-${product.id}`}>{warehouseName(product.almacenId)}</span>,
    <Pill key={`stock-${product.id}`} tone={Number(product.stock) <= 0 ? 'red' : 'warn'}>
      {formatNumber(product.stock)} u.
    </Pill>,
    <span key={`min-${product.id}`}>{formatNumber(product.minimo)} u.</span>,
    <strong key={`missing-${product.id}`}>
      {formatNumber(Math.max(0, Number(product.minimo) - Number(product.stock)))} u.
    </strong>,
    <Pill key={`status-${product.id}`} tone={Number(product.stock) <= 0 ? 'red' : 'warn'}>
      {Number(product.stock) <= 0 ? 'Agotado' : 'Reponer'}
    </Pill>,
    <Button
      key={`action-${product.id}`}
      to="/entradas"
      variant="ghost"
      size="small"
      data-tooltip={`Registrar una entrada de ${product.nombre}`}
    >
      <Icon name="box-arrow-in-down" /> Reponer
    </Button>,
  ])

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Control de stock"
        title="Alertas de inventario"
        subtitle="Productos con existencias iguales o inferiores al mínimo definido para la tienda."
        icon={<Icon name="bell" />}
        action={
          <div className="ts-head-actions">
            <Button
              to="/productos"
              variant="outline"
              data-tooltip="Consultar el catálogo y las existencias"
            >
              <Icon name="box-seam" /> Ver productos
            </Button>
            <Button
              to="/entradas"
              variant="primary"
              data-tooltip="Registrar el ingreso de mercadería"
            >
              <Icon name="box-arrow-in-down" /> Registrar entrada
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name="bell" />}
          label="Productos con alerta"
          value={formatNumber(alerts.length)}
          hint="Requieren reposición"
          tone="red"
        />
        <Kpi
          icon={<Icon name="bag-x" />}
          label="Productos agotados"
          value={formatNumber(outOfStock)}
          hint="Sin unidades disponibles"
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="boxes" />}
          label="Unidades por reponer"
          value={formatNumber(missingUnits)}
          hint="Para alcanzar el stock mínimo"
          tone="sky"
        />
        <Kpi
          icon={<Icon name="cash-coin" />}
          label="Inversión estimada"
          value={formatMoney(alertValue)}
          hint="Valor de la reposición sugerida"
          tone="mint"
        />
      </div>

      <Card
        title="Productos que requieren atención"
        subtitle={`${filtered.length} productos encontrados`}
        icon={<Icon name="exclamation-triangle" />}
      >
        {alerts.length ? (
          <>
            <div className="ts-toolbar">
              <div className="ts-toolbar-search">
                <Icon name="search" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar por producto, código o categoría…"
                  data-tooltip="Busca por producto, código o categoría"
                  aria-label="Buscar alertas"
                />
              </div>
              <Button
                variant="light"
                onClick={() => setSearch('')}
                data-tooltip="Quitar el filtro de búsqueda"
              >
                <Icon name="arrow-clockwise" /> Limpiar búsqueda
              </Button>
            </div>

            <DataTable
              headers={[
                'Producto',
                'Categoría',
                'Almacén',
                'Stock',
                'Mínimo',
                'Faltante',
                'Estado',
                'Acción',
              ]}
              rows={rows}
              emptyMessage="No hay alertas que coincidan con la búsqueda."
            />
          </>
        ) : (
          <EmptyState
            icon="✅"
            title="Todo el inventario está en orden"
            description="Ningún producto se encuentra por debajo de su stock mínimo. Sigue registrando ventas y movimientos para mantener el control."
            actionLabel="Ver productos"
            actionTo="/productos"
          />
        )}

        <p className="ts-table-note">
          <Icon name="info-circle" /> Las alertas se calculan automáticamente comparando el stock
          actual con el mínimo definido en cada producto.
        </p>
      </Card>
    </div>
  )
}
