import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { formatDateTime } from '../../lib/auth.js'
import { downloadSalesCsv } from '../../lib/csv.js'
import { formatMoney, formatNumber } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { DataTable } from '../../components/ui/DataTable.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Kpi } from '../../components/ui/Kpi.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { SaleDetailModal } from '../../components/admin/SaleDetailModal.jsx'

export function SalesPage() {
  const { currentUser } = useAuth()
  const { state } = useInventory()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [seller, setSeller] = useState('all')
  const [selectedSale, setSelectedSale] = useState(null)

  const sales = useMemo(
    () => (state.ventas || []).slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha)),
    [state.ventas],
  )

  const sellers = useMemo(() => {
    const map = new Map()
    sales.forEach((sale) => {
      if (sale.vendedorId) map.set(sale.vendedorId, sale.vendedorNombre)
    })
    return Array.from(map.entries())
  }, [sales])

  const today = new Date().toISOString().slice(0, 10)
  const todaySales = sales.filter((sale) => String(sale.fecha).slice(0, 10) === today)
  const revenue = sales.reduce((total, sale) => total + Number(sale.total), 0)
  const average = sales.length ? revenue / sales.length : 0

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return sales
      .filter((sale) => (status === 'all' ? true : sale.estado === status))
      .filter((sale) => (seller === 'all' ? true : sale.vendedorId === Number(seller)))
      .filter((sale) => {
        if (!term) return true
        return [sale.numero, sale.clienteNombre, sale.vendedorNombre, sale.metodoPago]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(term))
      })
  }, [sales, status, seller, search])

  const rows = filtered.map((sale) => [
    <div className="ts-sale-number" key={`number-${sale.id}`}>
      <span>🧾</span>
      <div>
        <strong>{sale.numero}</strong>
        <small>{sale.items.length} productos</small>
      </div>
    </div>,
    <span key={`date-${sale.id}`} className="ts-muted">
      {formatDateTime(sale.fecha)}
    </span>,
    <div className="ts-contact-cell" key={`client-${sale.id}`}>
      <strong>{sale.clienteNombre}</strong>
      <small>{sale.clienteCorreo || 'Sin correo'}</small>
    </div>,
    <span key={`seller-${sale.id}`}>{sale.vendedorNombre}</span>,
    <Pill key={`payment-${sale.id}`} tone="sky">
      {sale.metodoPago}
    </Pill>,
    <strong key={`total-${sale.id}`}>{formatMoney(sale.total)}</strong>,
    <Pill key={`status-${sale.id}`} tone={sale.estado === 'Completada' ? 'ok' : 'warn'}>
      {sale.estado}
    </Pill>,
    <Button
      key={`action-${sale.id}`}
      variant="ghost"
      size="small"
      onClick={() => setSelectedSale(sale)}
      data-tooltip={`Ver el detalle de la venta ${sale.numero}`}
    >
      <Icon name="eye" /> Ver
    </Button>,
  ])

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Operaciones"
        title="Ventas"
        subtitle={
          currentUser.rol === 'empleado'
            ? 'Consulta el historial y registra nuevas ventas para los clientes de la tienda.'
            : 'Historial completo de ventas, ingresos y atención al cliente.'
        }
        icon={<Icon name="receipt" />}
        action={
          <div className="ts-head-actions">
            <Button
              variant="outline"
              onClick={() => downloadSalesCsv(filtered)}
              data-tooltip="Descargar las ventas filtradas en formato CSV"
            >
              <Icon name="download" /> Exportar CSV
            </Button>
            <Button
              to="/ventas/nueva"
              variant="primary"
              data-tooltip="Registrar una nueva venta en mostrador"
            >
              <Icon name="plus-lg" /> Nueva venta
            </Button>
          </div>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi icon={<Icon name="receipt" />} label="Ventas registradas" value={formatNumber(sales.length)} tone="red" />
        <Kpi icon={<Icon name="cash-coin" />} label="Ingresos totales" value={formatMoney(revenue)} tone="mint" />
        <Kpi icon={<Icon name="graph-up" />} label="Ticket promedio" value={formatMoney(average)} tone="lemon" />
        <Kpi icon={<Icon name="clock-history" />} label="Ventas de hoy" value={formatNumber(todaySales.length)} tone="sky" />
      </div>

      <Card
        title="Historial de ventas"
        subtitle={`${filtered.length} operaciones encontradas`}
        icon={<Icon name="journal-check" />}
      >
        <div className="ts-toolbar">
          <div className="ts-toolbar-search">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Buscar por número, cliente o vendedor…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              data-tooltip="Busca por número, cliente o vendedor"
              aria-label="Buscar ventas"
            />
          </div>
          <div className="ts-toolbar-filters">
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              data-tooltip="Filtrar las ventas por estado"
              aria-label="Filtrar por estado"
            >
              <option value="all">Todos los estados</option>
              <option value="Completada">Completadas</option>
              <option value="Pendiente">Pendientes</option>
              <option value="Anulada">Anuladas</option>
            </select>
            <select
              value={seller}
              onChange={(event) => setSeller(event.target.value)}
              data-tooltip="Filtrar las ventas por vendedor"
              aria-label="Filtrar por vendedor"
            >
              <option value="all">Todos los vendedores</option>
              {sellers.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <DataTable
          headers={['Venta', 'Fecha', 'Cliente', 'Vendedor', 'Pago', 'Total', 'Estado', 'Acciones']}
          rows={rows}
          emptyMessage="No hay ventas que coincidan con los filtros."
        />
      </Card>

      {selectedSale && (
        <SaleDetailModal sale={selectedSale} onClose={() => setSelectedSale(null)} />
      )}
    </div>
  )
}
