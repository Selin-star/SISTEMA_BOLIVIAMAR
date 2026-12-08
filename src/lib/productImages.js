/**
 * Mapa de ilustraciones locales de productos.
 *
 * Las imágenes viven en `public/images/products` y se resuelven por código de
 * producto (JUG-XXX) para no depender de IDs ni de nombres editables. Si un
 * producto no tiene imagen o la carga falla, la interfaz conserva el emoji
 * original como respaldo.
 */
const IMAGE_BY_CODE = {
  'JUG-001': 'abaco-madera.svg',
  'JUG-002': 'rompecabezas-animales.svg',
  'JUG-003': 'bloques-construccion.svg',
  'JUG-004': 'pelotas-sensoriales.svg',
  'JUG-005': 'memoria-colores.svg',
  'JUG-006': 'letras-magneticas.svg',
  'JUG-007': 'oso-peluche.svg',
  'JUG-008': 'auto-carreras.svg',
  'JUG-009': 'set-cocina.svg',
  'JUG-010': 'dinosaurio-jurasico.svg',
  'JUG-011': 'avion-control-remoto.svg',
  'JUG-012': 'muneca-vestidos.svg',
  'JUG-013': 'maletin-doctor.svg',
  'JUG-014': 'cubo-magico.svg',
  'JUG-015': 'set-playa.svg',
  'JUG-016': 'tren-madera.svg',
  'JUG-017': 'robot-explorador.svg',
  'JUG-018': 'pista-canicas.svg',
  'JUG-019': 'kit-arte.svg',
  'JUG-020': 'set-te-madera.svg',
  'JUG-021': 'cometa-arcoiris.svg',
  'JUG-022': 'burbujas-magicas.svg',
}

const IMAGE_BY_NAME = {
  'ábaco de madera': 'abaco-madera.svg',
  'rompecabezas de animales': 'rompecabezas-animales.svg',
  'bloques de construcción': 'bloques-construccion.svg',
  'pelotas sensoriales': 'pelotas-sensoriales.svg',
  'memoria de colores': 'memoria-colores.svg',
  'letras magnéticas': 'letras-magneticas.svg',
  'oso de peluche gigante': 'oso-peluche.svg',
  'auto de carreras': 'auto-carreras.svg',
  'set de cocina infantil': 'set-cocina.svg',
  'dinosaurio jurásico': 'dinosaurio-jurasico.svg',
  'avión a control remoto': 'avion-control-remoto.svg',
  'muñeca con vestidos': 'muneca-vestidos.svg',
  'maletín de doctor': 'maletin-doctor.svg',
  'cubo mágico 3x3': 'cubo-magico.svg',
  'set de playa': 'set-playa.svg',
  'tren de madera': 'tren-madera.svg',
  'robot explorador': 'robot-explorador.svg',
  'pista de canicas': 'pista-canicas.svg',
  'kit de arte creativo': 'kit-arte.svg',
  'set de té de madera': 'set-te-madera.svg',
  'cometa arcoíris': 'cometa-arcoiris.svg',
  'burbujas mágicas': 'burbujas-magicas.svg',
}

const baseUrl = import.meta.env?.BASE_URL || './'

/** Devuelve la ruta local de la ilustración de un producto, o '' si no existe. */
export function productImage(product) {
  if (!product) return ''
  const file =
    IMAGE_BY_CODE[String(product.codigo || '').toUpperCase()] ||
    IMAGE_BY_NAME[String(product.nombre || '').trim().toLowerCase()]
  return file ? `${baseUrl}images/products/${file}` : ''
}

/** Texto alternativo descriptivo para lectores de pantalla. */
export function productImageAlt(product) {
  if (!product) return 'Juguete'
  const marca = product.marca ? ` de ${product.marca}` : ''
  return `${product.nombre || 'Juguete'}${marca}`
}
