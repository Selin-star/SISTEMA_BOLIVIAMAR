import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { createSeedState } from '../data/seed.js'
import { resourceTypes } from '../data/resourceTypes.js'
import { loadState, persistState } from '../lib/storage.js'
import { useAuth } from './AuthContext.jsx'
import { useToast } from './ToastContext.jsx'

const InventoryContext = createContext(null)

const findById = (collection, id) => collection.find((item) => item.id === Number(id))
const nameOf = (collection, id, fallback) => findById(collection, id)?.nombre || fallback
const nextCollectionId = (collection) =>
  Math.max(0, ...collection.map((item) => Number(item.id) || 0)) + 1

export function InventoryProvider({ children }) {
  const [state, setState] = useState(loadState)
  const { currentUser } = useAuth()
  const { showToast } = useToast()
  const isAdmin = currentUser?.rol === 'admin'
  const isStaff = currentUser?.rol === 'admin' || currentUser?.rol === 'empleado'
  const isClient = currentUser?.rol === 'cliente'

  useEffect(() => {
    if (!persistState(state)) {
      showToast('No se pudo guardar la información en este navegador')
    }
  }, [state, showToast])

  const saveResource = useCallback(
    (type, values, id = null) => {
      if (!isAdmin) {
        showToast('No tienes permisos para modificar el catálogo')
        return false
      }
      if (
        type === 'productos' &&
        state.productos.some(
          (item) => item.codigo.toLowerCase() === values.codigo.toLowerCase() && item.id !== id,
        )
      ) {
        showToast('El código del producto ya existe')
        return false
      }

      setState((previous) => {
        const list = previous[type]
        if (id) {
          return {
            ...previous,
            [type]: list.map((item) => (item.id === id ? { ...item, ...values } : item)),
          }
        }

        return { ...previous, [type]: [...list, { id: nextCollectionId(list), ...values }] }
      })

      showToast(id ? 'Cambios guardados correctamente' : 'Registro creado correctamente')
      return true
    },
    [isAdmin, state.productos, showToast],
  )

  const removeResource = useCallback(
    (type, id) => {
      if (!isAdmin) {
        showToast('No tienes permisos para eliminar registros del catálogo')
        return false
      }
      const hasProducts =
        (type === 'categorias' && state.productos.some((product) => product.categoriaId === id)) ||
        (type === 'almacenes' && state.productos.some((product) => product.almacenId === id))

      if (hasProducts) {
        showToast('No se puede eliminar: tiene productos asociados')
        return false
      }

      setState((previous) => ({
        ...previous,
        [type]: previous[type].filter((item) => item.id !== id),
      }))
      showToast('Registro eliminado')
      return true
    },
    [isAdmin, state.productos, showToast],
  )

  const registerMovement = useCallback(
    ({ type, productId, quantity, destinationId, note }) => {
      if (!isStaff) {
        showToast('No tienes permisos para registrar movimientos de inventario')
        return false
      }
      const product = findById(state.productos, productId)
      const amount = Number(quantity)
      const isTransfer = type === 'transferencias'
      const isEntry = type === 'entradas'
      const destination = Number(destinationId)

      if (!product || !Number.isSafeInteger(amount) || amount <= 0) {
        showToast('Datos no válidos')
        return false
      }
      if (!isEntry && amount > product.stock) {
        showToast('Stock insuficiente para registrar la operación')
        return false
      }
      if (isTransfer && !Number.isFinite(destination)) {
        showToast('Selecciona un almacén de destino válido')
        return false
      }
      if (isTransfer && destination === product.almacenId) {
        showToast('Selecciona un almacén distinto al actual')
        return false
      }

      setState((previous) => {
        const current = findById(previous.productos, productId)
        if (!current) return previous

        const originName = nameOf(previous.almacenes, current.almacenId, 'Sin almacén')
        const products = previous.productos.map((item) => {
          if (item.id !== current.id) return item
          if (isTransfer) return { ...item, almacenId: destination }
          return { ...item, stock: item.stock + (isEntry ? amount : -amount) }
        })

        const movement = {
          id: nextCollectionId(previous.movimientos),
          tipo: isTransfer ? 'Transferencia' : isEntry ? 'Entrada' : 'Salida',
          productoId: current.id,
          cantidad: amount,
          almacen: isTransfer
            ? `${originName} → ${nameOf(previous.almacenes, destination, 'Sin almacén')}`
            : originName,
          fecha: new Date().toISOString().slice(0, 10),
          detalle: note || (isTransfer ? 'Transferencia entre almacenes' : 'Movimiento de inventario'),
        }

        return {
          ...previous,
          productos: products,
          movimientos: [...previous.movimientos, movement],
        }
      })

      showToast('Movimiento registrado correctamente')
      return true
    },
    [isStaff, state.productos, showToast],
  )

  const registerSale = useCallback(
    ({
      clienteId = null,
      clienteNombre = 'Cliente ocasional',
      clienteCorreo = '',
      clienteTelefono = '',
      direccionEntrega = '',
      items = [],
      metodoPago = 'Efectivo',
      notas = '',
      vendedorId = null,
      vendedorNombre = 'Sistema',
    }) => {
      if (!currentUser) {
        showToast('Inicia sesión para registrar una venta')
        return { ok: false, error: 'Inicia sesión para registrar una venta.' }
      }
      if (!isStaff && !isClient) {
        showToast('No tienes permisos para registrar ventas')
        return { ok: false, error: 'No tienes permisos para registrar ventas.' }
      }

      const cleanItems = items
        .map((item) => {
          const product = findById(state.productos, item.productoId)
          const cantidad = Number(item.cantidad)
          if (!product || !Number.isSafeInteger(cantidad) || cantidad <= 0) return null
          return {
            productoId: product.id,
            codigo: product.codigo,
            nombre: product.nombre,
            emoji: product.emoji || '🧸',
            cantidad,
            precio: Number(product.precio),
            subtotal: Number(product.precio) * cantidad,
          }
        })
        .filter(Boolean)

      if (!cleanItems.length) {
        showToast('Agrega al menos un producto a la venta')
        return { ok: false, error: 'Agrega al menos un producto a la venta.' }
      }

      const quantities = new Map()
      cleanItems.forEach((item) => {
        quantities.set(item.productoId, (quantities.get(item.productoId) || 0) + item.cantidad)
      })

      for (const [productId, cantidad] of quantities.entries()) {
        const product = findById(state.productos, productId)
        if (!product || product.activo === false) {
          showToast('Uno de los productos ya no está disponible')
          return { ok: false, error: 'Uno de los productos ya no está disponible.' }
        }
        if (cantidad > Number(product.stock)) {
          showToast(`Stock insuficiente de ${product.nombre}`)
          return {
            ok: false,
            error: `Solo hay ${product.stock} unidades disponibles de ${product.nombre}.`,
          }
        }
      }

      const ventas = state.ventas || []
      const saleId = nextCollectionId(ventas)
      const subtotal = cleanItems.reduce((total, item) => total + item.subtotal, 0)
      const sale = {
        id: saleId,
        numero: `V-${String(saleId).padStart(4, '0')}`,
        fecha: new Date().toISOString(),
        clienteId: isClient ? currentUser.id : clienteId ? Number(clienteId) : null,
        clienteNombre: String(clienteNombre || 'Cliente ocasional').trim(),
        clienteCorreo: String(clienteCorreo || '').trim(),
        clienteTelefono: String(clienteTelefono || '').trim(),
        direccionEntrega: String(direccionEntrega || '').trim(),
        vendedorId: isStaff ? currentUser.id : null,
        vendedorNombre: isStaff ? currentUser.nombre : 'Tienda en línea',
        items: cleanItems,
        subtotal,
        descuento: 0,
        total: subtotal,
        metodoPago: metodoPago || 'Efectivo',
        estado: 'Completada',
        notas: String(notas || '').trim(),
      }

      setState((previous) => {
        const products = previous.productos.map((product) => {
          const cantidad = quantities.get(product.id) || 0
          if (!cantidad) return product
          return { ...product, stock: Math.max(0, Number(product.stock) - cantidad) }
        })

        const movementBase = nextCollectionId(previous.movimientos)
        const movements = cleanItems.map((item, index) => {
          const product = findById(previous.productos, item.productoId)
          return {
            id: movementBase + index,
            tipo: 'Salida',
            productoId: item.productoId,
            cantidad: item.cantidad,
            almacen: nameOf(previous.almacenes, product?.almacenId, 'Tienda'),
            fecha: sale.fecha.slice(0, 10),
            detalle: `Venta ${sale.numero}`,
          }
        })

        return {
          ...previous,
          productos: products,
          movimientos: [...previous.movimientos, ...movements],
          ventas: [...(previous.ventas || []), sale],
        }
      })

      showToast(`Venta ${sale.numero} registrada correctamente`)
      return { ok: true, sale }
    },
    [currentUser, isClient, isStaff, state.productos, state.ventas, showToast],
  )

  const resetData = useCallback(() => {
    if (!isAdmin) {
      showToast('No tienes permisos para restaurar los datos')
      return false
    }
    setState(createSeedState())
    showToast('Catálogo y movimientos restaurados')
    return true
  }, [isAdmin, showToast])

  const helpers = useMemo(() => {
    const byId = (type, id) => findById(state[type], id)
    const productName = (id) => byId('productos', id)?.nombre || 'Producto eliminado'
    const categoryName = (id) => byId('categorias', id)?.nombre || 'Sin categoría'
    const warehouseName = (id) => byId('almacenes', id)?.nombre || 'Sin almacén'
    const activeProducts = state.productos.filter((product) => product.activo !== false)
    const stockTotal = activeProducts.reduce(
      (total, product) => total + Number(product.stock),
      0,
    )
    const alerts = activeProducts.filter(
      (product) => Number(product.stock) <= Number(product.minimo),
    )

    return {
      byId,
      productName,
      categoryName,
      warehouseName,
      stockTotal,
      alerts,
    }
  }, [state])

  const value = useMemo(
    () => ({
      state,
      resourceTypes,
      saveResource,
      removeResource,
      registerMovement,
      registerSale,
      resetData,
      ...helpers,
    }),
    [
      state,
      saveResource,
      removeResource,
      registerMovement,
      registerSale,
      resetData,
      helpers,
    ],
  )

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}

export function useInventory() {
  const context = useContext(InventoryContext)
  if (!context) throw new Error('useInventory debe usarse dentro de InventoryProvider')
  return context
}
