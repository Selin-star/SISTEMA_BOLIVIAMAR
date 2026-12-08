export function Section11() {
  return (
    <section id="sec-11" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        11. Alcances y Límites
      </h4>
      <div className={'row g-3'}>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded border-primary bg-white h-100'}>
            <h6 className={'fw-bold text-primary mb-2'}>
              <i className={'bi bi-check-all me-1'}></i> Alcances Implementados
            </h6>
            <ul className={'small text-secondary mb-0 ps-3'}>
              <li>
                Gestión completa de Catálogos (Categorías, Productos, Proveedores, Almacenes).
              </li>
              <li>Módulo de Entradas multi-item con detalle valorado.</li>
              <li>Módulo de Salidas con validación obligatoria de existencias.</li>
              <li>Transferencias atómicas entre múltiples sucursales.</li>
              <li>Kardex físico valorado automatizado por almacén y por producto.</li>
              <li>9 Reportes operacionales con filtros, CSV e impresión.</li>
              <li>Seguridad RBAC (Admin, Almacén, Gerencia) y auditoría.</li>
            </ul>
          </div>
        </div>
        <div className={'col-md-6'}>
          <div className={'p-3 border rounded border-secondary bg-white h-100'}>
            <h6 className={'fw-bold text-secondary mb-2'}>
              <i className={'bi bi-slash-circle me-1'}></i> Límites del Sistema
            </h6>
            <ul className={'small text-secondary mb-0 ps-3'}>
              <li>
                No incluye pasarela de pagos electrónicos: los pedidos en línea se coordinan con el
                equipo de la tienda.
              </li>
              <li>
                No se integra con la facturación electrónica del SIN (Servicio de Impuestos
                Nacionales).
              </li>
              <li>No contempla gestión de recursos humanos ni nómina de sueldos.</li>
              <li>Los datos de ejemplo corresponden a información de referencia del proyecto.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export const section11 = {
  id: 'sec-11',
  title: '11. Alcances y Límites',
  Component: Section11,
}
