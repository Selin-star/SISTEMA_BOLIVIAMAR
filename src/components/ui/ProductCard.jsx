import { memo } from 'react'
import { Link } from 'react-router-dom'
import { formatMoney } from '../../lib/format.js'
import { Icon } from './Icon.jsx'
import { Pill } from './Pill.jsx'
import { ProductThumb } from './ProductThumb.jsx'

export const ProductCard = memo(function ProductCard({
  product,
  category,
  canBuy = true,
  onAdd,
  manageLink = false,
}) {
  const stock = Number(product.stock)
  const isOut = stock <= 0
  const isLow = stock > 0 && stock <= Number(product.minimo)

  return (
    <article className={`ts-product-card ts-tone-${product.color || 'red'}`}>
      <Link
        className="ts-product-media"
        to={`/producto/${product.id}`}
        aria-label={`Ver el detalle de ${product.nombre}`}
        data-tooltip={`Ver el detalle de ${product.nombre}`}
      >
        <ProductThumb product={product} className="ts-product-image" decorative />
        <span className="ts-product-shape ts-product-shape-one" aria-hidden="true" />
        <span className="ts-product-shape ts-product-shape-two" aria-hidden="true" />
        {product.destacado && <span className="ts-product-flag">★ Destacado</span>}
        {isOut && <span className="ts-product-out">Agotado</span>}
      </Link>

      <div className="ts-product-body">
        <div className="ts-product-meta">
          <span className="ts-product-category">
            {category?.icon || '🎁'} {category?.nombre || 'Juguetes'}
          </span>
          {isLow && <Pill tone="warn">Últimas unidades</Pill>}
        </div>
        <h3>
          <Link to={`/producto/${product.id}`} data-tooltip={`Ver el detalle de ${product.nombre}`}>
            {product.nombre}
          </Link>
        </h3>
        <p className="ts-product-age">
          <Icon name="person-hearts" /> {product.edad || 'Todas las edades'}
          {product.marca ? ` · ${product.marca}` : ''}
        </p>
        <div className="ts-product-foot">
          <div className="ts-product-price">
            <strong>{formatMoney(product.precio)}</strong>
            <span>{isOut ? 'Sin stock' : `${stock} disponibles`}</span>
          </div>
          {manageLink ? (
            <Link
              className="ts-icon-btn ts-icon-btn-soft"
              to="/productos"
              data-tooltip={`Gestionar ${product.nombre} en el inventario`}
              aria-label={`Gestionar ${product.nombre}`}
            >
              <Icon name="sliders" />
            </Link>
          ) : (
            <button
              className="ts-icon-btn ts-icon-btn-primary"
              type="button"
              onClick={() => onAdd?.(product)}
              disabled={isOut || !canBuy}
              data-tooltip={
                isOut
                  ? `${product.nombre} está agotado`
                  : !canBuy
                    ? 'Inicia sesión como cliente para comprar'
                    : `Agregar ${product.nombre} al carrito`
              }
              aria-label={`Agregar ${product.nombre} al carrito`}
            >
              <Icon name={isOut ? 'bag-x' : 'bag-plus'} />
            </button>
          )}
        </div>
      </div>
    </article>
  )
})
