export function Section03() {
  return (
    <section id="sec-3" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        3. Planteamiento del Problema
      </h4>
      <p className={'text-secondary'}>
        El problema central identificado en la gestión operativa de Boliviamar S.R.L. radica en la{' '}
        <strong>
          inexistencia de un sistema web unificado y transaccional que centralice y valide en tiempo
          real el flujo de existencias de juguetes en sus diversos almacenes
        </strong>
        .
      </p>
      <p className={'text-secondary'}>Las principales manifestaciones del problema son:</p>
      <ul className={'text-secondary'}>
        <li>
          <strong>Inconsistencia de existencias:</strong> Registro de salidas con cantidades
          superiores al inventario real presente en el depósito físico.
        </li>
        <li>
          <strong>Carencia de trazabilidad:</strong> Pérdida de visibilidad de las transferencias de
          lotes de juguetes entre el Almacén Central de El Alto y las sucursales de distribución.
        </li>
        <li>
          <strong>Omisión de alertas de reposición:</strong> Juguetes agotados en almacén sin aviso
          oportuno para efectuar nuevos pedidos a proveedores.
        </li>
        <li>
          <strong>Dificultad en la consolidación de reportes:</strong> El cálculo de la valoración
          del inventario requería jornadas completas de cruce manual de planillas propensas a
          errores aritméticos.
        </li>
      </ul>
    </section>
  )
}

export const section03 = {
  id: 'sec-3',
  title: '3. Planteamiento del Problema',
  Component: Section03,
}
