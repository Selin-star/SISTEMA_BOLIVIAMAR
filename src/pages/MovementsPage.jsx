import { useMemo, useState } from 'react'
import { MovementFormModal } from '../components/inventory/MovementFormModal.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { DataTable } from '../components/ui/DataTable.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Kpi } from '../components/ui/Kpi.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { useInventory } from '../context/InventoryContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatDate } from '../lib/auth.js'
import { formatNumber } from '../lib/format.js'

const movementConfig = {
  entradas: {
    eyebrow: 'Control de inventario',
    heading: 'Entradas de mercadería',
    description:
      'Registra el ingreso de juguetes al inventario y mantén actualizadas las existencias de cada almacén.',
    buttonLabel: 'Registrar entrada',
    typeLabel: 'Entrada',
    icon: 'box-arrow-in-down',
    tone: 'mint',
    pillTone: 'ok',
    sign: '+',
    emptyMessage: 'Todavía no se registraron entradas de mercadería.',
  },
  salidas: {
    eyebrow: 'Control de inventario',
    heading: 'Salidas de inventario',
    description:
      'Registra retiros, ajustes y salidas de productos con validación automática de existencias.',
    buttonLabel: 'Registrar salida',
    typeLabel: 'Salida',
    icon: 'box-arrow-up-right',
    tone: 'lemon',
    pillTone: 'warn',
    sign: '−',
    emptyMessage: 'Todavía no se registraron salidas de inventario.',
  },
  transferencias: {
    eyebrow: 'Control de inventario',
    heading: 'Transferencias entre almacenes',
    description:
      'Mueve productos de un almacén a otro y conserva la trazabilidad completa de cada operación.',
    buttonLabel: 'Registrar transferencia',
    typeLabel: 'Transferencia',
    icon: 'arrow-left-right',
    tone: 'sky',
    pillTone: 'sky',
    sign: '↔',
    emptyMessage: 'Todavía no se registraron transferencias entre almacenes.',
  },
}

export function MovementsPage({ type }) {
  const { state, productName } = useInventory()
  const { showToast } = useToast()
  const [formOpen, setFormOpen] = useState(false)
  const [search, setSearch] = useState('')
  const config = movementConfig[type]

  const movements = useMemo(
    () =>
      state.movimientos
        .filter((movement) => movement.tipo === config.typeLabel)
        .slice()
        .reverse(),
    [state.movimientos, config.typeLabel],
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return movements
    return movements.filter((movement) =>
      [productName(movement.productoId), movement.almacen, movement.detalle, movement.fecha]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term)),
    )
  }, [movements, productName, search])

  const units = movements.reduce((total, movement) => total + Number(movement.cantidad), 0)
  const productsInvolved = new Set(movements.map((movement) => movement.productoId)).size
  const lastDate = movements[0]?.fecha

  const handleOpen = () => {
    if (!state.productos.length) {
      showToast('Primero agrega un producto al catálogo')
      return
    }
    setFormOpen(true)
  }

  const rows = filtered.map((movement) => {
    const product = state.productos.find((item) => item.id === movement.productoId)
    return [
    <span className="ts-muted" key={`date-${movement.id}`}>
      {formatDate(movement.fecha)}
    </span>,
    <div className="ts-product-cell" key={`product-${movement.id}`}>
      <ProductThumb
        product={product}
        className={`ts-product-cell-emoji ts-thumb ts-tone-${config.tone}`}
        decorative
      />
      <div>
        <strong>{productName(movement.productoId)}</strong>
        <small>Movimiento #{movement.id}</small>
      </div>
    </div>,
    <Pill key={`qty-${movement.id}`} tone={config.pillTone}>
      {config.sign} {formatNumber(movement.cantidad)} u.
    </Pill>,
    <span key={`warehouse-${movement.id}`}>{movement.almacen}</span>,
    <span className="ts-muted" key={`detail-${movement.id}`}>
      {movement.detalle || 'Sin observaciones'}
    </span>,
    ]
  })

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow={config.eyebrow}
        title={config.heading}
        subtitle={config.description}
        icon={<Icon name={config.icon} />}
        action={
          <div className="ts-head-actions">
            <Button
              to="/kardex"
              variant="outline"
              data-tooltip="Consultar el historial completo de movimientos"
            >
              <Icon name="journal-text" /> Ver kardex
            </Button>
            <Button
              variant="primary"
              onClick={handleOpen}
              data-tooltip={config.description}
            >
              <Icon name="plus-lg" /> {config.buttonLabel}
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi
          icon={<Icon name={config.icon} />}
          label="Operaciones registradas"
          value={formatNumber(movements.length)}
          hint="En el historial de inventario"
          tone={config.tone}
        />
        <Kpi
          icon={<Icon name="boxes" />}
          label="Unidades movidas"
          value={formatNumber(units)}
          hint="Suma de todas las operaciones"
          tone="red"
        />
        <Kpi
          icon={<Icon name="box-seam" />}
          label="Productos involucrados"
          value={formatNumber(productsInvolved)}
          hint="Juguetes con movimientos"
          tone="lemon"
        />
        <Kpi
          icon={<Icon name="calendar-check" />}
          label="Último registro"
          value={lastDate ? formatDate(lastDate) : '—'}
          hint={lastDate ? 'Fecha de la operación más reciente' : 'Sin movimientos aún'}
          tone="sky"
        />
      </div>

      <Card
        title={`Historial de ${config.heading.toLowerCase()}`}
        subtitle={`${filtered.length} registros encontrados`}
        icon={<Icon name="clock-history" />}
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
              aria-label="Buscar movimientos"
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
          headers={['Fecha', 'Producto', 'Cantidad', 'Almacén', 'Observaciones']}
          rows={rows}
          emptyMessage={config.emptyMessage}
        />

        <p className="ts-table-note">
          <Icon name="shield-check" /> Cada movimiento actualiza el stock y queda registrado en el
          kardex del inventario.
        </p>
      </Card>

      {formOpen && <MovementFormModal type={type} onClose={() => setFormOpen(false)} />}
    </div>
  )
}
