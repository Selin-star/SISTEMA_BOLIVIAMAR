export function Section08() {
  return (
    <section id="sec-8" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        8. Objetivos Específicos
      </h4>
      <ol className={'text-secondary'}>
        <li className={'mb-2'}>
          <strong>Levantar y sistematizar los requerimientos funcionales y no funcionales</strong>{' '}
          que regulan los procesos de almacenamiento, compras, despachos y traslados de juguetes
          educativos.
        </li>
        <li className={'mb-2'}>
          <strong>Diseñar los modelos del sistema</strong> mediante herramientas de Análisis
          Estructurado (DFDs, Diccionario de Datos, MER) y Análisis Orientado a Objetos (Casos de
          Uso, Clases UML, Secuencia, Actividades y Estados).
        </li>
        <li className={'mb-2'}>
          <strong>Construir una base de datos relacional normalizada en MySQL</strong> que garantice
          integridad referencial, índices óptimos y unicidad por producto y almacén.
        </li>
        <li className={'mb-2'}>
          <strong>Implementar los módulos administrativos de catálogo</strong>: categorías
          pedagógicas, productos didácticos con SKU único, proveedores y almacenes.
        </li>
        <li className={'mb-2'}>
          <strong>Desarrollar el motor transaccional de movimientos</strong> (entradas
          multi-producto, salidas con bloqueo de stock y transferencias atómicas inter-almacén) que
          actualice automáticamente el kardex físico.
        </li>
        <li className={'mb-2'}>
          <strong>Integrar un módulo de alertas de stock y reportes ejecutivos</strong> con
          capacidad de exportación a CSV y plantillas imprimibles / PDF.
        </li>
        <li>
          <strong>Establecer mecanismos de seguridad informática</strong>: control de acceso basado
          en roles (RBAC), tokens anti-CSRF, hash bcrypt y registro de auditoría.
        </li>
      </ol>
    </section>
  )
}

export const section08 = {
  id: 'sec-8',
  title: '8. Objetivos Específicos',
  Component: Section08,
}
