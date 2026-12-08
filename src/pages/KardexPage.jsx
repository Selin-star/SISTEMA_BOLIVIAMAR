import { useMemo, useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { DataTable } from '../components/ui/DataTable.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Kpi } from '../components/ui/Kpi.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { useInventory } from '../context/InventoryContext.jsx'
import { formatDate } from '../lib/auth.js'
import { formatNumber } from '../lib/format.js'

const typeTone = {
  Entrada: 'ok',
  Salida: 'warn',
  Transferencia: 'sky',
}

const typeIcon = {
  Entrada: 'box-arrow-in-down',
  Salida: 'box-arrow-up-right',
  Transferencia: 'arrow-left-right',
}

export function KardexPage() {
  const { state, productName } = useInventory()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const movements = useMemo(
    () => state.movimientos.slice().sort((a, b) => Number(b.id) - Number(a.id)),
    [state.movimientos],
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return movements
      .filter((movement) => (typeFilter === 'all' ? true : movement.tipo === typeFilter))
      .filter((movement) => {
        if (!term) return true
        return [productName(movement.productoId), movement.almacen, movement.detalle, movement.fecha]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(term))
      })
  }, [movements, productName, search, typeFilter])

  const counts = useMemo(
    () => ({
      total: movements.length,
      entradas: movements.filter((movement) => movement.tipo === 'Entrada').length,
      salidas: movements.filter((movement) => movement.tipo === 'Salida').length,
      transferencias: movements.filter((movement) => movement.tipo === 'Transferencia').length,
    }),
    [movements],
  )

  const rows = filtered.map((movement) => {
    const product = state.productos.find((item) => item.id === movement.productoId)
    return [
    <span className="ts-muted" key={`date-${movement.id}`}>
      {formatDate(movement.fecha)}
    </span>,
    <Pill key={`type-${movement.id}`} tone={typeTone[movement.tipo] || 'neutral'}>
      <Icon name={typeIcon[movement.tipo] || 'arrow-left-right'} /> {movement.tipo}
    </Pill>,
    <div className="ts-product-cell" key={`product-${movement.id}`}>
      <ProductThumb product={product} className="ts-product-cell-emoji ts-thumb ts-tone-sky" decorative />
      <div>
        <strong>{productName(movement.productoId)}</strong>
        <small>Movimiento #{movement.id}</small>
      </div>
    </div>,
    <strong key={`qty-${movement.id}`}>{formatNumber(movement.cantidad)} u.</strong>,
    <span key={`warehouse-${movement.id}`}>{movement.almacen}</span>,
    <span className="ts-muted" key={`detail-${movement.id}`}>
      {movement.detalle || 'Sin observaciones'}
    </span>,
    ]
  })

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Trazabilidad"
        title="Kardex de movimientos"
        subtitle="Consulta el historial completo de entradas, salidas y transferencias del inventario."
        icon={<Icon name="journal-text" />}
        action={
          <div className="ts-head-actions">
            <Button
              to="/entradas"
              variant="outline"
              data-tooltip="Registrar el ingreso de mercadería"
            >
              <Icon name="box-arrow-in-down" /> Nueva entrada
            </Button>
            <Button
              to="/salidas"
              variant="primary"
              data-tooltip="Registrar un retiro o ajuste de existencias"
            >
              <Icon name="box-arrow-up-right" /> Nueva salida
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name="journal-text" />}
          label="Movimientos totales"
          value={formatNumber(counts.total)}
          hint="Historial completo del inventario"
          tone="red"
        />
        <Kpi
          icon={<Icon name="box-arrow-in-down" />}
          label="Entradas"
          value={formatNumber(counts.entradas)}
          hint="Ingresos de mercadería"
          tone="mint"
        />
        <Kpi
          icon={<Icon name="box-arrow-up-right" />}
          label="Salidas"
          value={formatNumber(counts.salidas)}
          hint="Retiros y ajustes"
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="arrow-left-right" />}
          label="Transferencias"
          value={formatNumber(counts.transferencias)}
          hint="Movimientos entre almacenes"
          tone="sky"
        />
      </div>

      <Card
        title="Historial completo"
        subtitle={`${filtered.length} movimientos encontrados`}
        icon={<Icon name="clipboard-data" />}
      >
        <div className="ts-toolbar">
          <div className="ts-toolbar-search">
            <Icon name="search" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por producto, almacén u observación…"
              data-tooltip="Busca por producto, almacén u observación"
              aria-label="Buscar en el kardex"
            />
          </div>
          <div className="ts-toolbar-filters">
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              data-tooltip="Filtrar por tipo de movimiento"
              aria-label="Filtrar por tipo de movimiento"
            >
              <option value="all">Todos los movimientos</option>
              <option value="Entrada">Entradas</option>
              <option value="Salida">Salidas</option>
              <option value="Transferencia">Transferencias</option>
            </select>
          </div>
        </div>

        <DataTable
          headers={['Fecha', 'Tipo', 'Producto', 'Cantidad', 'Ubicación', 'Observación']}
          rows={rows}
          emptyMessage="No hay movimientos que coincidan con los filtros seleccionados."
        />

        <p className="ts-table-note">
          <Icon name="info-circle" /> El kardex conserva el detalle de cada operación y sirve de
          respaldo para auditar las existencias.
        </p>
      </Card>
    </div>
  )
}
