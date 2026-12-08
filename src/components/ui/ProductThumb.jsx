import { useState } from 'react'
import { productImage, productImageAlt } from '../../lib/productImages.js'

/**
 * Miniatura de producto con respaldo automático al emoji original.
 *
 * - `decorative`: la imagen es puramente visual y su texto accesible lo aporta
 *   el contenedor (por ejemplo, el enlace de la tarjeta).
 * - `className`: se aplica al `<img>` o al `<span>` de respaldo.
 */
export function ProductThumb({ product, className = '', decorative = false, loading = 'lazy' }) {
  const [failed, setFailed] = useState(false)
  const src = productImage(product)
  const emoji = product?.emoji || '🧸'

  if (!src || failed) {
    return (
      <span className={`${className} is-emoji`} aria-hidden={decorative ? 'true' : undefined}>
        {emoji}
      </span>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={decorative ? '' : productImageAlt(product)}
      width="400"
      height="400"
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
