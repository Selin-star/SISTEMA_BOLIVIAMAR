export function Section12() {
  return (
    <section id="sec-12" className={''}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        12. Planificación de Actividades y Marco Teórico
      </h4>
      <p className={'text-secondary'}>
        El proyecto se estructuró bajo un modelo iterativo e incremental basado en el Proceso
        Unificado de Desarrollo (RUP), dividido en 4 fases principales:
      </p>
      <div className={'table-responsive mb-4'}>
        <table className={'table table-bordered table-sm small align-middle'}>
          <thead className={'table-light'}>
            <tr>
              <th>Fase RUP</th>
              <th>Actividades Principales</th>
              <th>Entregables Técnicos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>1. Inicio</strong>
              </td>
              <td>
                Entrevistas con stakeholders, levantamiento del problema, fijación de objetivos y
                límites.
              </td>
              <td>Documento de Visión, Matriz de Requisitos.</td>
            </tr>
            <tr>
              <td>
                <strong>2. Elaboración</strong>
              </td>
              <td>
                Modelado estructurado (DFD, MER), modelado orientado a objetos (UML) y arquitectura
                MVC.
              </td>
              <td>Casos de Uso, Clases UML, Esquema SQL normalizado.</td>
            </tr>
            <tr>
              <td>
                <strong>3. Construcción</strong>
              </td>
              <td>
                Codificación PHP 8.2 con PDO, interfaz Bootstrap 5, validación transaccional de
                stock.
              </td>
              <td>Código fuente funcional, vistas, migraciones y seeders.</td>
            </tr>
            <tr>
              <td>
                <strong>4. Transición</strong>
              </td>
              <td>
                Pruebas funcionales de los 9 pasos del flujo de negocio, pruebas de estrés y
                despliegue local.
              </td>
              <td>Manual de usuario, README y suite de pruebas.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={'p-3 bg-light rounded border'}>
        <h6 className={'fw-bold text-dark mb-2'}>Fundamentos del Marco Teórico:</h6>
        <ul className={'text-secondary small mb-0'}>
          <li>
            <strong>Kardex de Inventario Físico Valorado:</strong> Registro sistemático que mantiene
            el historial de entradas, salidas y saldos remanentes tanto en unidades físicas como en
            importes monetarios.
          </li>
          <li>
            <strong>Transacciones ACID:</strong> Conjunto de propiedades (Atomicidad, Consistencia,
            Aislamiento, Durabilidad) que garantizan que las operaciones de modificación de
            inventario se ejecuten por completo o se anulen en su totalidad ante cualquier
            imprevisto.
          </li>
          <li>
            <strong>Arquitectura Modelo-Vista-Controlador (MVC):</strong> Patrón de arquitectura de
            software que separa la lógica de acceso a datos (Modelos), la lógica de presentación
            visual (Vistas) y la orquestación del flujo de negocio (Controladores).
          </li>
        </ul>
      </div>
    </section>
  )
}

export const section12 = {
  id: 'sec-12',
  title: '12. Planificación de Actividades y Marco Teórico',
  Component: Section12,
}
