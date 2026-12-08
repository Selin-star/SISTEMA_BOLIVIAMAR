export function Section14() {
  return (
    <section id="sec-14" className={'mb-5'}>
      <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-3'}>
        14. Reglas de Negocio (RN)
      </h4>
      <div className={'table-responsive'}>
        <table className={'table table-bordered table-sm small align-middle'}>
          <thead className={'table-light'}>
            <tr>
              <th style={{ width: '15%' }}>Código</th>
              <th style={{ width: '30%' }}>Regla</th>
              <th>Criterio de Validación Implementado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>RN-01</code>
              </td>
              <td>Stock No Editable Directamente</td>
              <td>
                Las existencias de un juguete no se ingresan ni se modifican manualmente en el
                catálogo de productos. Solo cambian por transacciones de entradas, salidas o
                transferencias.
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-02</code>
              </td>
              <td>No Negatividad de Existencias</td>
              <td>
                El stock físico de un producto en cualquier almacén debe ser siempre un número
                entero mayor o igual a cero (<code>cantidad &gt;= 0</code>).
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-03</code>
              </td>
              <td>Atomicidad de Salidas</td>
              <td>
                Si una salida involucra varios juguetes y uno de ellos no posee existencias
                suficientes en el almacén seleccionado, la operación se anula por completo
                (Rollback).
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-04</code>
              </td>
              <td>Transferencias Entre Almacenes Distintos</td>
              <td>
                El almacén origen y el almacén destino de una transferencia no pueden ser iguales (
                <code>almacen_origen != almacen_destino</code>).
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-05</code>
              </td>
              <td>Conservación de Masa en Transferencias</td>
              <td>
                En una transferencia, la cantidad descontada en origen es exactamente idéntica a la
                incrementada en destino; la suma de existencias de la empresa no varía.
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-06</code>
              </td>
              <td>Inmutabilidad de Kardex</td>
              <td>
                Los registros de movimientos de inventario en el kardex son estrictamente de solo
                lectura y no pueden ser eliminados ni alterados para garantizar auditoría contable.
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-07</code>
              </td>
              <td>Clasificación de Alertas de Stock</td>
              <td>
                Agotado: <code>Stock == 0</code>
                <br />
                Bajo Stock: <code>0 &lt; Stock &lt; Stock_Minimo</code>
                <br />
                En Mínimo: <code>Stock == Stock_Minimo</code>
                <br />
                Normal: <code>Stock &gt; Stock_Minimo</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>RN-08</code>
              </td>
              <td>Integridad Referencial de Categorías</td>
              <td>
                No se permite la eliminación física de una categoría si tiene productos registrados;
                debe desactivarse lógicamente para preservar el historial.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

export const section14 = {
  id: 'sec-14',
  title: '14. Reglas de Negocio (RN)',
  Component: Section14,
}
