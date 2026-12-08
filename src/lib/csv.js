/**
 * Exporta el catálogo de productos a CSV (separador ";" y BOM para Excel).
 */
export function downloadProductsCsv(products, categoryName, warehouseName) {
  const header = ['Código', 'Producto', 'Categoría', 'Almacén', 'Stock', 'Mínimo', 'Precio']
  const rows = products.map((product) => [
    product.codigo,
    product.nombre,
    categoryName(product.categoriaId),
    warehouseName(product.almacenId),
    product.stock,
    product.minimo,
    product.precio,
  ])

  downloadCsv('boliviamar_productos.csv', header, rows)
}

export function downloadSalesCsv(sales) {
  const header = [
    'Número',
    'Fecha',
    'Cliente',
    'Vendedor',
    'Artículos',
    'Método de pago',
    'Estado',
    'Total',
  ]
  const rows = sales.map((sale) => [
    sale.numero,
    new Date(sale.fecha).toLocaleString('es-BO'),
    sale.clienteNombre,
    sale.vendedorNombre,
    sale.items.map((item) => `${item.cantidad} x ${item.nombre}`).join(' | '),
    sale.metodoPago,
    sale.estado,
    sale.total,
  ])

  downloadCsv('boliviamar_ventas.csv', header, rows)
}

function downloadCsv(filename, header, rows) {
  const csv =
    '\ufeff' +
    [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(';'))
      .join('\r\n')

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
