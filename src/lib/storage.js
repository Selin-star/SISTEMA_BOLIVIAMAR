import { createSeedState, LEGACY_STORAGE_KEYS, STORAGE_KEY } from '../data/seed.js'

/**
 * Completa los campos que falten en cada registro almacenado usando el seed,
 * pero respeta las altas y bajas realizadas por el usuario. Antes se volvían a
 * insertar los registros eliminados al recargar la página.
 */
const hydrateCollection = (seedCollection, storedCollection, { appendSeed = false } = {}) => {
  if (!Array.isArray(storedCollection)) return seedCollection

  const seedById = new Map(seedCollection.map((item) => [item.id, item]))
  const hydrated = storedCollection.map((item) => ({
    ...(seedById.get(item.id) || {}),
    ...item,
  }))

  if (!appendSeed) return hydrated

  const storedIds = new Set(storedCollection.map((item) => item.id))
  return [...hydrated, ...seedCollection.filter((item) => !storedIds.has(item.id))]
}

const normalizeStoredState = (stored, { appendSeed = false } = {}) => {
  const seed = createSeedState()

  return {
    ...seed,
    ...stored,
    categorias: hydrateCollection(seed.categorias, stored.categorias, { appendSeed }),
    almacenes: hydrateCollection(seed.almacenes, stored.almacenes, { appendSeed }),
    proveedores: hydrateCollection(seed.proveedores, stored.proveedores, { appendSeed }),
    productos: hydrateCollection(seed.productos, stored.productos, { appendSeed }),
    movimientos: Array.isArray(stored.movimientos) ? stored.movimientos : seed.movimientos,
    ventas: Array.isArray(stored.ventas) ? stored.ventas : seed.ventas,
  }
}

export function loadState() {
  try {
    const current = localStorage.getItem(STORAGE_KEY)
    if (current) return normalizeStoredState(JSON.parse(current))

    for (const key of LEGACY_STORAGE_KEYS) {
      const legacy = localStorage.getItem(key)
      if (legacy) return normalizeStoredState(JSON.parse(legacy), { appendSeed: true })
    }

    return createSeedState()
  } catch {
    return createSeedState()
  }
}

export function persistState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export { STORAGE_KEY }
