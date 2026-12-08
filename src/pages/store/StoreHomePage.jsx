import { useCallback, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useInventory } from '../../context/InventoryContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatNumber } from '../../lib/format.js'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { ProductCard } from '../../components/ui/ProductCard.jsx'
import { ProductThumb } from '../../components/ui/ProductThumb.jsx'
import { RainbowHeroArt } from '../../components/ui/RainbowHeroArt.jsx'

const categoryPreview = {
  1: { codigo: 'JUG-001', nombre: 'Ábaco de madera', emoji: '🧮' },
  2: { codigo: 'JUG-002', nombre: 'Rompecabezas de animales', emoji: '🧩' },
  3: { codigo: 'JUG-004', nombre: 'Pelotas sensoriales', emoji: '🎾' },
  4: { codigo: 'JUG-005', nombre: 'Memoria de colores', emoji: '🎲' },
  5: { codigo: 'JUG-007', nombre: 'Oso de peluche gigante', emoji: '🧸' },
  6: { codigo: 'JUG-003', nombre: 'Bloques de construcción', emoji: '🧱' },
  7: { codigo: 'JUG-021', nombre: 'Cometa arcoíris', emoji: '🪁' },
  8: { codigo: 'JUG-008', nombre: 'Auto de carreras', emoji: '🚗' },
}

const benefits = [
  {
    icon: 'stars',
    title: 'Juguetes con propósito',
    text: 'Seleccionamos opciones que estimulan la creatividad, la lógica y el juego en familia.',
  },
  {
    icon: 'shield-check',
    title: 'Compra acompañada',
    text: 'Nuestro equipo te ayuda a elegir el regalo ideal según la edad y los intereses del niño.',
  },
  {
    icon: 'truck',
    title: 'Entrega coordinada',
    text: 'Coordinamos la entrega en La Paz, El Alto y Cochabamba para que el regalo llegue a tiempo.',
  },
]

export function StoreHomePage() {
  const { state } = useInventory()
  const { currentUser } = useAuth()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const products = useMemo(
    () => state.productos.filter((product) => product.activo !== false),
    [state.productos],
  )
  const showcase = useMemo(() => {
    const featured = products.filter((product) => product.destacado).slice(0, 8)
    return featured.length ? featured : products.slice(0, 8)
  }, [products])
  const categories = state.categorias
  const salesCount = state.ventas?.length || 0

  const categoriesById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  )

  const categoryCounts = useMemo(() => {
    const counts = new Map()
    for (const product of products) {
      counts.set(product.categoriaId, (counts.get(product.categoriaId) || 0) + 1)
    }
    return counts
  }, [products])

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

  const accountTarget = currentUser
    ? currentUser.rol === 'admin'
      ? '/admin'
      : currentUser.rol === 'empleado'
        ? '/empleado'
        : '/mi-cuenta'
    : '/registro'

  return (
    <div className="ts-page ts-home">
      <section className="ts-hero ts-hero-brand">
        <div className="ts-hero-copy">
          <span className="ts-eyebrow">
            <Icon name="stars" /> Diversión, creatividad e imaginación
          </span>
          <h1>
            Bienvenido a un mundo de <span>juguetes</span> para imaginar.
          </h1>
          <p>
            En BOLIVIAMAR cada rincón está pensado para jugar, crear y aprender. Descubre peluches,
            muñecas, bloques, vehículos y juegos para todas las edades.
          </p>
          <div className="ts-hero-actions">
            <Button
              to="/catalogo"
              variant="primary"
              data-tooltip="Explorar todos los juguetes disponibles"
            >
              <Icon name="shop-window" /> Explorar catálogo
            </Button>
            <Button
              to={currentUser ? accountTarget : '/login'}
              variant="outline"
              data-tooltip={
                currentUser
                  ? 'Ir al panel principal de tu cuenta'
                  : 'Iniciar sesión en tu cuenta BOLIVIAMAR'
              }
            >
              <Icon name={currentUser ? 'speedometer2' : 'box-arrow-in-right'} />
              {currentUser ? 'Ir a mi panel' : 'Iniciar sesión'}
            </Button>
          </div>
          <div className="ts-hero-trust">
            <span>
              <Icon name="check-circle" /> Juguetes seleccionados
            </span>
            <span>
              <Icon name="check-circle" /> Atención personalizada
            </span>
            <span>
              <Icon name="check-circle" /> Compra segura
            </span>
          </div>
          <div className="ts-hero-stats">
            <div>
              <strong>{formatNumber(products.length)}</strong>
              <span>Juguetes</span>
            </div>
            <div>
              <strong>{formatNumber(categories.length)}</strong>
              <span>Categorías</span>
            </div>
            <div>
              <strong>{formatNumber(salesCount)}</strong>
              <span>Compras felices</span>
            </div>
          </div>
        </div>

        <RainbowHeroArt />
      </section>

      <section className="ts-section">
        <div className="ts-section-head">
          <div>
            <span className="ts-eyebrow">Explora por categoría</span>
            <h2>Encuentra el juguete perfecto</h2>
          </div>
          <Link
            className="ts-link-arrow"
            to="/catalogo"
            data-tooltip="Ver todos los juguetes del catálogo"
          >
            Ver todo el catálogo <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="ts-category-grid">
          {categories.map((category) => {
            const count = categoryCounts.get(category.id) || 0
            return (
              <Link
                className={`ts-category-card ts-tone-${category.color || 'red'}`}
                key={category.id}
                to={`/catalogo?categoria=${category.id}`}
                data-tooltip={`Ver los ${count} juguetes de ${category.nombre}`}
              >
                <span className="ts-category-icon" aria-hidden="true">
                  {category.icon || '🎁'}
                </span>
                <span className="ts-category-art" aria-hidden="true">
                  <ProductThumb
                    product={
                      categoryPreview[category.id] || {
                        codigo: '',
                        nombre: category.nombre,
                        emoji: category.icon || '🎁',
                      }
                    }
                    decorative
                  />
                </span>
                <strong>{category.nombre}</strong>
                <span>{count} juguetes</span>
                <Icon name="arrow-up-right" className="ts-category-arrow" />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="ts-section">
        <div className="ts-section-head">
          <div>
            <span className="ts-eyebrow">Favoritos de la tienda</span>
            <h2>Juguetes destacados</h2>
          </div>
          <Link
            className="ts-link-arrow"
            to="/catalogo"
            data-tooltip="Ver todos los juguetes destacados"
          >
            Ver todos <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="ts-product-grid">
          {showcase.map((product) => (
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
      </section>

      <section className="ts-promo">
        <div className="ts-promo-copy">
          <span className="ts-eyebrow ts-eyebrow-light">El regalo perfecto existe</span>
          <h2>Haz que cada cumpleaños sea inolvidable.</h2>
          <p>
            Arma tu lista de regalos, elige tus favoritos y recibe atención personalizada de nuestro
            equipo.
          </p>
          <Button
            to="/catalogo"
            variant="light"
            data-tooltip="Ver ideas de regalos para cada ocasión"
          >
            <Icon name="gift" /> Descubrir regalos
          </Button>
        </div>
        <div className="ts-promo-toys" aria-hidden="true">
          <span>🎈</span>
          <span>🎉</span>
          <span>🧸</span>
          <span>🎁</span>
        </div>
      </section>

      <section className="ts-section">
        <div className="ts-section-head">
          <div>
            <span className="ts-eyebrow">La experiencia BOLIVIAMAR</span>
            <h2>Más que una juguetería</h2>
          </div>
        </div>
        <div className="ts-benefit-grid">
          {benefits.map((benefit) => (
            <article className="ts-benefit" key={benefit.title}>
              <span className="ts-benefit-icon">
                <Icon name={benefit.icon} />
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
