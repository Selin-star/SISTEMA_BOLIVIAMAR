import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext.jsx'
import { useInventory } from './InventoryContext.jsx'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'boliviamar_carts_v3'

const loadCarts = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const persistCarts = (carts) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(carts))
  } catch {
    // El carrito sigue funcionando en memoria durante la sesión.
  }
}

export function CartProvider({ children }) {
  const { currentUser } = useAuth()
  const { state } = useInventory()
  const [carts, setCarts] = useState(loadCarts)

  useEffect(() => {
    persistCarts(carts)
  }, [carts])

  const items = currentUser ? carts[currentUser.id] || [] : []

  const updateItems = useCallback(
    (updater) => {
      if (!currentUser || currentUser.rol !== 'cliente') return
      setCarts((previous) => {
        const current = previous[currentUser.id] || []
        return { ...previous, [currentUser.id]: updater(current) }
      })
    },
    [currentUser],
  )

  const addItem = useCallback(
    (productId, quantity = 1) => {
      if (!currentUser) {
        return {
          ok: false,
          requiresAuth: true,
          error: 'Inicia sesión como cliente para agregar productos al carrito.',
        }
      }
      if (currentUser.rol !== 'cliente') {
        return {
          ok: false,
          error: 'Las compras en línea están disponibles para cuentas de cliente.',
        }
      }

      const product = state.productos.find((item) => item.id === Number(productId))
      if (!product || product.activo === false) {
        return { ok: false, error: 'Este producto ya no está disponible.' }
      }
      if (Number(product.stock) <= 0) {
        return { ok: false, error: 'Este producto está agotado por el momento.' }
      }

      const amount = Math.max(1, Number(quantity) || 1)
      const current = items.find((item) => item.productId === product.id)?.cantidad || 0
      const nextQuantity = current + amount
      if (nextQuantity > Number(product.stock)) {
        return {
          ok: false,
          error: `Solo hay ${product.stock} unidades disponibles de ${product.nombre}.`,
        }
      }

      updateItems((previous) => {
        const exists = previous.find((item) => item.productId === product.id)
        if (exists) {
          return previous.map((item) =>
            item.productId === product.id ? { ...item, cantidad: nextQuantity } : item,
          )
        }
        return [...previous, { productId: product.id, cantidad: amount }]
      })

      return { ok: true, quantity: nextQuantity }
    },
    [currentUser, items, state.productos, updateItems],
  )

  const setQuantity = useCallback(
    (productId, quantity) => {
      const product = state.productos.find((item) => item.id === Number(productId))
      const amount = Number(quantity)
      if (!product || !Number.isFinite(amount)) return

      if (amount <= 0) {
        updateItems((previous) => previous.filter((item) => item.productId !== product.id))
        return
      }

      const safeAmount = Math.min(Math.max(1, Math.floor(amount)), Math.max(1, Number(product.stock)))
      updateItems((previous) =>
        previous.map((item) =>
          item.productId === product.id ? { ...item, cantidad: safeAmount } : item,
        ),
      )
    },
    [state.productos, updateItems],
  )

  const removeItem = useCallback(
    (productId) => {
      updateItems((previous) => previous.filter((item) => item.productId !== Number(productId)))
    },
    [updateItems],
  )

  const clearCart = useCallback(() => {
    updateItems(() => [])
  }, [updateItems])

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = state.productos.find((candidate) => candidate.id === item.productId)
          if (!product) return null
          return {
            ...item,
            product,
            subtotal: Number(product.precio) * Number(item.cantidad),
          }
        })
        .filter(Boolean),
    [items, state.productos],
  )

  const subtotal = useMemo(
    () => detailedItems.reduce((total, item) => total + item.subtotal, 0),
    [detailedItems],
  )

  const count = useMemo(
    () => detailedItems.reduce((total, item) => total + Number(item.cantidad || 0), 0),
    [detailedItems],
  )

  const validateCart = useCallback(() => {
    if (!detailedItems.length) {
      return { ok: false, error: 'Tu carrito está vacío.' }
    }

    for (const item of detailedItems) {
      if (item.product.activo === false) {
        return { ok: false, error: `${item.product.nombre} ya no está disponible.` }
      }
      if (Number(item.cantidad) > Number(item.product.stock)) {
        return {
          ok: false,
          error: `Solo quedan ${item.product.stock} unidades de ${item.product.nombre}.`,
        }
      }
    }

    return { ok: true }
  }, [detailedItems])

  const value = useMemo(
    () => ({
      items,
      detailedItems,
      count,
      subtotal,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      validateCart,
    }),
    [items, detailedItems, count, subtotal, addItem, setQuantity, removeItem, clearCart, validateCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart debe usarse dentro de CartProvider')
  return context
}
