export function Section13() {
  return (
    <section id="sec-13" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        13. Requisitos Funcionales y No Funcionales
      </h4>
      <h6 className={'fw-bold text-primary mb-2'}>Requisitos Funcionales (RF):</h6>
      <div className={'table-responsive mb-4'}>
        <table className={'table table-bordered table-sm small align-middle'}>
          <thead className={'table-light'}>
            <tr>
              <th style={{ width: '15%' }}>Código</th>
              <th style={{ width: '35%' }}>Nombre del Requisito</th>
              <th>Descripción Operativa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>RF-01</code>
              </td>
              <td>Gestión de Categorías</td>
              <td>
                Crear, editar, consultar y cambiar de estado categorías de juguetes didácticos. No
                permite eliminar categorías con productos asociados.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-02</code>
              </td>
              <td>Gestión de Juguetes (Productos)</td>
              <td>
                Registrar juguetes con SKU único, nombre, marca, precio referencial, edad
                recomendada, stock mínimo e imagen. El stock físico es de solo lectura.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-03</code>
              </td>
              <td>Gestión de Proveedores</td>
              <td>
                Registrar y mantener información de proveedores comerciales de insumos y juguetes,
                visualizando su historial de compras asociadas.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-04</code>
              </td>
              <td>Gestión de Almacenes</td>
              <td>
                Registrar almacenes físicos y consultar el desglose de existencias disponibles por
                cada ubicación de manera independiente.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-05</code>
              </td>
              <td>Entradas de Mercadería</td>
              <td>
                Registrar ingresos de múltiples juguetes en una sola operación transaccional,
                incrementando existencias y registrando el kardex.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-06</code>
              </td>
              <td>Salidas de Inventario</td>
              <td>
                Verificar existencias antes de autorizar despachos. Si la cantidad solicitada supera
                el stock disponible en el almacén, rechaza la operación por completo.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-07</code>
              </td>
              <td>Transferencias Inter-almacén</td>
              <td>
                Mover juguetes de un almacén origen a un almacén destino de forma atómica: descuenta
                en origen, suma en destino y mantiene el stock global intacto.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-08</code>
              </td>
              <td>Kardex Automatizado</td>
              <td>
                Generar y consultar la bitácora cronológica con saldos anteriores y resultantes para
                cada movimiento de almacén.
              </td>
            </tr>
            <tr>
              <td>
                <code>RF-09</code>
              </td>
              <td>Alertas y Reportes Oficiales</td>
              <td>
                Notificar productos agotados o bajo stock mínimo, y permitir la exportación de 9
                tipos de reportes a formatos CSV e impresión / PDF.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h6 className={'fw-bold text-primary mb-2'}>Requisitos No Funcionales (RNF):</h6>
      <div className={'row g-3'}>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light'}>
            <strong className={'d-block text-dark mb-1'}>RNF-01: Rendimiento</strong>
            <span className={'small text-secondary'}>
              Tiempos de respuesta menores a 500ms en consultas de inventario y ejecución de
              transacciones en menos de 200ms en el motor MySQL.
            </span>
          </div>
        </div>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light'}>
            <strong className={'d-block text-dark mb-1'}>RNF-02: Seguridad</strong>
            <span className={'small text-secondary'}>
              Protección contra inyección SQL mediante sentencias preparadas PDO, tokens anti-CSRF
              en todos los formularios y hashes bcrypt.
            </span>
          </div>
        </div>
        <div className={'col-md-4'}>
          <div className={'p-3 border rounded bg-light'}>
            <strong className={'d-block text-dark mb-1'}>RNF-03: Usabilidad (UX)</strong>
            <span className={'small text-secondary'}>
              Diseño responsive para laptops, tablets y móviles con paleta corporativa moderna y
              soporte opcional de Modo Oscuro.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export const section13 = {
  id: 'sec-13',
  title: '13. Requisitos Funcionales y No Funcionales',
  Component: Section13,
}
