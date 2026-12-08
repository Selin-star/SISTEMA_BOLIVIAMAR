import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useInventory } from '../context/InventoryContext.jsx'
import { formatMoney, formatNumber } from '../lib/format.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { ConfirmModal } from '../components/ui/ConfirmModal.jsx'
import { DataTable } from '../components/ui/DataTable.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Kpi } from '../components/ui/Kpi.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { ResourceFormModal } from '../components/inventory/ResourceFormModal.jsx'

export function ResourcePage({ type }) {
  const { currentUser } = useAuth()
  const { state, resourceTypes, categoryName, warehouseName, removeResource } = useInventory()
  const config = resourceTypes[type]
  const canManage = currentUser?.rol === 'admin'
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [stockFilter, setStockFilter] = useState('all')
  const [form, setForm] = useState(null)
  const [recordToDelete, setRecordToDelete] = useState(null)

  useEffect(() => {
    setSearch('')
    setCategoryFilter('all')
    setStockFilter('all')
    setForm(null)
    setRecordToDelete(null)
  }, [type])

  const records = useMemo(() => {
    const term = search.trim().toLowerCase()
    return state[type].filter((item) => {
      if (type === 'productos') {
        if (categoryFilter !== 'all' && item.categoriaId !== Number(categoryFilter)) return false
        if (stockFilter === 'out' && Number(item.stock) > 0) return false
        if (stockFilter === 'low' && !(Number(item.stock) > 0 && Number(item.stock) <= Number(item.minimo))) {
          return false
        }
        if (stockFilter === 'available' && Number(item.stock) <= 0) return false
      }
      if (!term) return true
      return JSON.stringify(item).toLowerCase().includes(term)
    })
  }, [state, type, search, categoryFilter, stockFilter])

  const productStats = useMemo(() => {
    const active = state.productos.filter((product) => product.activo !== false)
    return {
      total: state.productos.length,
      units: active.reduce((sum, product) => sum + Number(product.stock), 0),
      value: active.reduce((sum, product) => sum + Number(product.stock) * Number(product.precio), 0),
      low: active.filter((product) => Number(product.stock) <= Number(product.minimo)).length,
    }
  }, [state.productos])

  const handleDelete = () => {
    if (!recordToDelete) return
    const removed = removeResource(type, recordToDelete.id)
    if (removed) setRecordToDelete(null)
  }

  const productCell = (product) => (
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
    </div>
  )

  const actions = (item) => (
    <div className="ts-row-actions" key={`actions-${item.id}`}>
      {type === 'productos' && (
        <Link
          className="ts-icon-btn ts-icon-btn-soft"
          to={`/producto/${item.id}`}
          data-tooltip={`Ver ${item.nombre} en la tienda`}
          aria-label={`Ver ${item.nombre}`}
        >
          <Icon name="eye" />
        </Link>
      )}
      {canManage ? (
        <>
          <button
            className="ts-icon-btn ts-icon-btn-soft"
            type="button"
            onClick={() => setForm({ id: item.id })}
            data-tooltip={`Editar ${item.nombre}`}
            aria-label={`Editar ${item.nombre}`}
          >
            <Icon name="pencil-square" />
          </button>
          <button
            className="ts-icon-btn ts-icon-btn-danger"
            type="button"
            onClick={() => setRecordToDelete(item)}
            data-tooltip={`Eliminar ${item.nombre}`}
            aria-label={`Eliminar ${item.nombre}`}
          >
            <Icon name="trash3" />
          </button>
        </>
      ) : (
        <span className="ts-muted">Solo consulta</span>
      )}
    </div>
  )

  const rows = records.map((item) => {
    if (type === 'productos') {
      return [
        productCell(item),
        <span key={`cat-${item.id}`}>{categoryName(item.categoriaId)}</span>,
        <span key={`wh-${item.id}`}>{warehouseName(item.almacenId)}</span>,
        <Pill
          key={`stock-${item.id}`}
          tone={Number(item.stock) <= 0 ? 'red' : Number(item.stock) <= Number(item.minimo) ? 'warn' : 'ok'}
        >
          {formatNumber(item.stock)} u.
        </Pill>,
        <strong key={`price-${item.id}`}>{formatMoney(item.precio)}</strong>,
        actions(item),
      ]
    }

    if (type === 'categorias') {
      return [
        <div className="ts-product-cell" key={`cat-${item.id}`}>
          <span className={`ts-product-cell-emoji ts-tone-${item.color || 'red'}`}>
            {item.icon || '🎁'}
          </span>
          <div>
            <strong>{item.nombre}</strong>
            <small>{item.descripcion || 'Sin descripción'}</small>
          </div>
        </div>,
        <span key={`desc-${item.id}`}>{item.descripcion || '—'}</span>,
        <Pill key={`count-${item.id}`} tone="sky">
          {state.productos.filter((product) => product.categoriaId === item.id).length} productos
        </Pill>,
        actions(item),
      ]
    }

    if (type === 'almacenes') {
      return [
        <div className="ts-product-cell" key={`wh-${item.id}`}>
          <span className="ts-product-cell-emoji ts-tone-sky">
            <Icon name="houses" />
          </span>
          <div>
            <strong>{item.nombre}</strong>
            <small>{item.ubicacion}</small>
          </div>
        </div>,
        <span key={`loc-${item.id}`}>{item.ubicacion}</span>,
        <Pill key={`count-${item.id}`} tone="lemon">
          {state.productos.filter((product) => product.almacenId === item.id).length} productos
        </Pill>,
        actions(item),
      ]
    }

    return [
      <div className="ts-product-cell" key={`sup-${item.id}`}>
        <span className="ts-product-cell-emoji ts-tone-mint">
          <Icon name="truck" />
        </span>
        <div>
          <strong>{item.nombre}</strong>
          <small>Proveedor del catálogo</small>
        </div>
      </div>,
      <span key={`phone-${item.id}`}>{item.telefono || '—'}</span>,
      <span key={`mail-${item.id}`}>{item.correo || '—'}</span>,
      actions(item),
    ]
  })

  const kpis =
    type === 'productos'
      ? [
          { icon: 'box-seam', label: 'Productos registrados', value: formatNumber(productStats.total), tone: 'red' },
          { icon: 'boxes', label: 'Unidades en stock', value: formatNumber(productStats.units), tone: 'mint' },
          { icon: 'cash-coin', label: 'Valor del inventario', value: formatMoney(productStats.value), tone: 'lemon' },
          { icon: 'bell', label: 'Productos con alerta', value: formatNumber(productStats.low), tone: 'sky' },
        ]
      : type === 'categorias'
        ? [
            { icon: 'tags', label: 'Categorías', value: formatNumber(state.categorias.length), tone: 'red' },
            { icon: 'box-seam', label: 'Productos', value: formatNumber(state.productos.length), tone: 'mint' },
            { icon: 'grid', label: 'Promedio por categoría', value: formatNumber(Math.round(state.productos.length / Math.max(1, state.categorias.length))), tone: 'lemon' },
          ]
        : type === 'almacenes'
          ? [
              { icon: 'houses', label: 'Almacenes', value: formatNumber(state.almacenes.length), tone: 'red' },
              { icon: 'boxes', label: 'Unidades totales', value: formatNumber(productStats.units), tone: 'mint' },
              { icon: 'cash-coin', label: 'Valor almacenado', value: formatMoney(productStats.value), tone: 'lemon' },
            ]
          : [
              { icon: 'truck', label: 'Proveedores', value: formatNumber(state.proveedores.length), tone: 'red' },
              { icon: 'telephone', label: 'Con teléfono', value: formatNumber(state.proveedores.filter((p) => p.telefono).length), tone: 'mint' },
              { icon: 'envelope', label: 'Con correo', value: formatNumber(state.proveedores.filter((p) => p.correo).length), tone: 'lemon' },
            ]

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow={canManage ? 'Administración' : 'Consulta de catálogo'}
        title={config.heading}
        subtitle={config.description}
        icon={<Icon name={type === 'productos' ? 'box-seam' : type === 'categorias' ? 'tags' : type === 'almacenes' ? 'houses' : 'truck'} />}
        action={
          canManage ? (
            <Button
              variant="primary"
              onClick={() => setForm({ id: null })}
              data-tooltip={`Crear un nuevo registro de ${config.heading.toLowerCase()}`}
            >
              <Icon name="plus-lg" /> Nuevo registro
            </Button>
          ) : (
            <div className="ts-head-actions">
              <Button
                to="/catalogo"
                variant="outline"
                data-tooltip="Ver la tienda pública"
              >
                <Icon name="shop-window" /> Ver tienda
              </Button>
              <Button
                to="/entradas"
                variant="primary"
                data-tooltip="Registrar el ingreso de mercadería"
              >
                <Icon name="box-arrow-in-down" /> Registrar entrada
              </Button>
            </div>
          )
        }
      />

      <div className={`ts-kpi-grid ${kpis.length === 4 ? 'ts-kpi-grid-4' : 'ts-kpi-grid-3'}`}>
        {kpis.map((kpi) => (
          <Kpi
            key={kpi.label}
            icon={<Icon name={kpi.icon} />}
            label={kpi.label}
            value={kpi.value}
            tone={kpi.tone}
          />
        ))}
      </div>

      <Card
        title={`Listado de ${config.heading.toLowerCase()}`}
        subtitle={`${records.length} registros encontrados`}
        icon={<Icon name="clipboard-data" />}
      >
        <div className="ts-toolbar">
          <div className="ts-toolbar-search">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Buscar por nombre, código u otros datos…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              data-tooltip="Busca por nombre, código u otros datos del registro"
              aria-label={`Buscar ${config.heading.toLowerCase()}`}
            />
          </div>
          {type === 'productos' && (
            <div className="ts-toolbar-filters">
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                data-tooltip="Filtrar los productos por categoría"
                aria-label="Filtrar por categoría"
              >
                <option value="all">Todas las categorías</option>
                {state.categorias.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.nombre}
                  </option>
                ))}
              </select>
              <select
                value={stockFilter}
                onChange={(event) => setStockFilter(event.target.value)}
                data-tooltip="Filtrar los productos por disponibilidad"
                aria-label="Filtrar por stock"
              >
                <option value="all">Todo el stock</option>
                <option value="available">Con stock</option>
                <option value="low">Stock bajo</option>
                <option value="out">Agotados</option>
              </select>
            </div>
          )}
        </div>

        <DataTable
          headers={config.headers}
          rows={rows}
          emptyMessage={`No se encontraron registros en ${config.heading.toLowerCase()}.`}
        />

        {!canManage && (
          <p className="ts-table-note">
            <Icon name="info-circle" /> Tu rol permite consultar el catálogo y registrar
            movimientos de stock. La creación y eliminación de productos está reservada al
            administrador.
          </p>
        )}
      </Card>

      {form && <ResourceFormModal type={type} id={form.id} onClose={() => setForm(null)} />}

      {recordToDelete && (
        <ConfirmModal
          title="Eliminar registro"
          message={`¿Seguro que deseas eliminar "${recordToDelete.nombre}"? Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
          onClose={() => setRecordToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
