import { useCallback, useMemo } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatNumber } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { EmptyState } from '../../components/ui/EmptyState.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { ProductCard } from '../../components/ui/ProductCard.jsx'

const sortOptions = [
  { value: 'relevance', label: 'Más relevantes' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name', label: 'Nombre A-Z' },
  { value: 'newest', label: 'Novedades' },
]

const availabilityOptions = [
  { value: 'all', label: 'Todos los productos' },
  { value: 'available', label: 'Con stock disponible' },
  { value: 'low', label: 'Últimas unidades' },
  { value: 'out', label: 'Agotados' },
]

export function CatalogPage() {
  const { state } = useInventory()
  const { currentUser } = useAuth()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()

  const search = params.get('q') || ''
  const category = params.get('categoria') || 'all'
  const availability = params.get('disponibilidad') || 'all'
  const sort = params.get('orden') || 'relevance'

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const products = useMemo(
    () => state.productos.filter((product) => product.activo !== false),
    [state.productos],
  )

  const categoriesById = useMemo(
    () => new Map(state.categorias.map((item) => [item.id, item])),
    [state.categorias],
  )

  const categoryCounts = useMemo(() => {
    const counts = new Map()
    for (const product of products) {
      counts.set(product.categoriaId, (counts.get(product.categoriaId) || 0) + 1)
    }
    return counts
  }, [products])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    let list = products.filter((product) => {
      if (category !== 'all' && product.categoriaId !== Number(category)) return false
      if (availability === 'available' && Number(product.stock) <= 0) return false
      if (
        availability === 'low' &&
        !(Number(product.stock) > 0 && Number(product.stock) <= Number(product.minimo))
      ) {
        return false
      }
      if (availability === 'out' && Number(product.stock) > 0) return false
      if (!term) return true
      const categoryName = categoriesById.get(product.categoriaId)?.nombre || ''
      return [product.nombre, product.codigo, product.descripcion, product.marca, categoryName]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    })

    list = [...list]
    if (sort === 'price-asc') list.sort((a, b) => Number(a.precio) - Number(b.precio))
    if (sort === 'price-desc') list.sort((a, b) => Number(b.precio) - Number(a.precio))
    if (sort === 'name') list.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    if (sort === 'newest') list.sort((a, b) => Number(b.id) - Number(a.id))
    if (sort === 'relevance') {
      list.sort((a, b) => Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)))
    }
    return list
  }, [products, categoriesById, search, category, availability, sort])

  const handleAdd = useCallback(
    (product) => {
      if (!currentUser) {
        showToast('Inicia sesión como cliente para agregar productos al carrito')
        navigate('/login', { state: { from: '/catalogo' } })
        return
      }
      if (currentUser.rol !== 'cliente') {
        showToast('Las compras en línea están disponibles para cuentas de cliente')
        return
      }
      const result = addItem(product.id, 1)
      if (result.ok) showToast(`${product.nombre} se agregó al carrito`)
      else showToast(result.error)
    },
    [addItem, currentUser, navigate, showToast],
  )

  const clearFilters = () => setParams(new URLSearchParams(), { replace: true })
  const activeCategory = categoriesById.get(Number(category))

  return (
    <div className="ts-page">
      <nav className="ts-breadcrumb" aria-label="Ruta de navegación">
        <Link to="/inicio" data-tooltip="Volver a la página principal">
          Inicio
        </Link>
        <Icon name="chevron-right" />
        <span>Catálogo</span>
        {activeCategory && (
          <>
            <Icon name="chevron-right" />
            <span>{activeCategory.nombre}</span>
          </>
        )}
      </nav>

      <header className="ts-catalog-head">
        <div>
          <span className="ts-eyebrow">
            <Icon name="shop-window" /> Catálogo de juguetes
          </span>
          <h1>{activeCategory ? activeCategory.nombre : 'Todos los juguetes'}</h1>
          <p>
            {activeCategory
              ? activeCategory.descripcion
              : 'Explora nuestra colección y encuentra el regalo ideal para cada ocasión.'}
          </p>
        </div>
        <div className="ts-catalog-count">
          <strong>{formatNumber(filtered.length)}</strong>
          <span>productos encontrados</span>
        </div>
      </header>

      <div className="ts-catalog-layout">
        <aside className="ts-filters" aria-label="Filtros del catálogo">
          <div className="ts-filter-block">
            <h3>
              <Icon name="search" /> Buscar
            </h3>
            <div className="ts-input-icon ts-input-icon-sm">
              <Icon name="search" />
              <input
                type="search"
                value={search}
                onChange={(event) => setFilter('q', event.target.value)}
                placeholder="Nombre, código o marca"
                data-tooltip="Busca por nombre, código o marca del juguete"
                aria-label="Buscar productos"
              />
            </div>
          </div>

          <div className="ts-filter-block">
            <h3>
              <Icon name="tags" /> Categorías
            </h3>
            <div className="ts-filter-list">
              <button
                type="button"
                className={category === 'all' ? 'active' : undefined}
                data-tooltip="Mostrar juguetes de todas las categorías"
                onClick={() => setFilter('categoria', 'all')}
              >
                <span>Todas las categorías</span>
                <small>{products.length}</small>
              </button>
              {state.categorias.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={Number(category) === item.id ? 'active' : undefined}
                  data-tooltip={`Filtrar por ${item.nombre}`}
                  onClick={() => setFilter('categoria', String(item.id))}
                >
                  <span>
                    {item.icon} {item.nombre}
                  </span>
                  <small>{categoryCounts.get(item.id) || 0}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="ts-filter-block">
            <h3>
              <Icon name="bag-check" /> Disponibilidad
            </h3>
            <div className="ts-filter-list">
              {availabilityOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  className={availability === option.value ? 'active' : undefined}
                  data-tooltip={`Mostrar: ${option.label.toLowerCase()}`}
                  onClick={() => setFilter('disponibilidad', option.value)}
                >
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ts-filter-block">
            <h3>
              <Icon name="arrow-down-up" /> Ordenar por
            </h3>
            <select
              value={sort}
              data-tooltip="Elige el orden en que se muestran los juguetes"
              onChange={(event) => setFilter('orden', event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <Button
            variant="light"
            className="ts-btn-block"
            onClick={clearFilters}
            data-tooltip="Quitar todos los filtros y ver el catálogo completo"
          >
            <Icon name="arrow-clockwise" /> Limpiar filtros
          </Button>
        </aside>

        <section className="ts-catalog-results">
          <div className="ts-catalog-toolbar">
            <span>
              Mostrando <strong>{filtered.length}</strong> de {products.length} productos
            </span>
            <select
              className="ts-toolbar-sort"
              value={sort}
              onChange={(event) => setFilter('orden', event.target.value)}
              data-tooltip="Cambiar el orden de los resultados"
              aria-label="Ordenar productos"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length ? (
            <div className="ts-product-grid">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  category={categoriesById.get(product.categoriaId)}
                  canBuy={!currentUser || currentUser.rol === 'cliente'}
                  onAdd={handleAdd}
                  manageLink={Boolean(currentUser && currentUser.rol !== 'cliente')}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="🔎"
              title="No encontramos juguetes con esos filtros"
              description="Prueba con otra categoría, revisa la disponibilidad o limpia los filtros para ver todo el catálogo."
              actionLabel="Limpiar filtros"
              onAction={clearFilters}
            />
          )}
        </section>
      </div>
    </div>
  )
}
