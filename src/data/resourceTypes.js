export const CATEGORY_COLORS = [
  { value: 'red', label: 'Rojo' },
  { value: 'sky', label: 'Celeste' },
  { value: 'mint', label: 'Menta' },
  { value: 'lemon', label: 'Amarillo' },
  { value: 'rose', label: 'Rosa' },
  { value: 'orange', label: 'Naranja' },
  { value: 'green', label: 'Verde' },
  { value: 'violet', label: 'Violeta' },
]

export const resourceTypes = {
  productos: {
    heading: 'Productos',
    description: 'Catálogo de juguetes, precios y existencias.',
    headers: ['Producto', 'Categoría', 'Almacén', 'Stock', 'Precio', 'Acciones'],
    fields: [
      { name: 'codigo', label: 'Código', type: 'text', required: true, placeholder: 'JUG-023' },
      { name: 'nombre', label: 'Nombre del producto', type: 'text', required: true },
      {
        name: 'descripcion',
        label: 'Descripción',
        type: 'textarea',
        required: false,
        full: true,
        placeholder: 'Describe el juguete, sus materiales y beneficios.',
      },
      { name: 'categoriaId', label: 'Categoría', type: 'categorias', required: true },
      { name: 'almacenId', label: 'Almacén', type: 'almacenes', required: true },
      { name: 'marca', label: 'Marca', type: 'text', required: false, placeholder: 'BOLIVIAMAR' },
      { name: 'edad', label: 'Edad recomendada', type: 'text', required: false, placeholder: '3+' },
      { name: 'emoji', label: 'Ícono del producto', type: 'text', required: false, placeholder: '🧸' },
      { name: 'stock', label: 'Stock actual', type: 'number', required: true },
      { name: 'minimo', label: 'Stock mínimo', type: 'number', required: true },
      { name: 'precio', label: 'Precio (Bs)', type: 'number', required: true },
      {
        name: 'destacado',
        label: 'Destacar en la tienda',
        type: 'checkbox',
        required: false,
        full: true,
      },
      {
        name: 'activo',
        label: 'Producto visible en la tienda',
        type: 'checkbox',
        required: false,
        full: true,
      },
    ],
  },
  categorias: {
    heading: 'Categorías',
    description: 'Organización del catálogo de juguetes.',
    headers: ['Categoría', 'Descripción', 'Productos', 'Acciones'],
    fields: [
      { name: 'nombre', label: 'Nombre', type: 'text', required: true },
      { name: 'descripcion', label: 'Descripción', type: 'text', required: false },
      { name: 'icon', label: 'Ícono (emoji)', type: 'text', required: false, placeholder: '🧸' },
      {
        name: 'color',
        label: 'Color de la categoría',
        type: 'select',
        options: CATEGORY_COLORS,
        required: false,
      },
    ],
  },
  almacenes: {
    heading: 'Almacenes',
    description: 'Ubicaciones físicas del inventario.',
    headers: ['Almacén', 'Ubicación', 'Productos', 'Acciones'],
    fields: [
      { name: 'nombre', label: 'Nombre', type: 'text', required: true },
      { name: 'ubicacion', label: 'Ubicación', type: 'text', required: true },
    ],
  },
  proveedores: {
    heading: 'Proveedores',
    description: 'Directorio de proveedores del catálogo.',
    headers: ['Proveedor', 'Teléfono', 'Correo', 'Acciones'],
    fields: [
      { name: 'nombre', label: 'Nombre', type: 'text', required: true },
      { name: 'telefono', label: 'Teléfono', type: 'tel', required: false },
      { name: 'correo', label: 'Correo', type: 'email', required: false },
    ],
  },
}

export const resourceKeys = Object.keys(resourceTypes)
