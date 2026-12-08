import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section18() {
  return (
    <section id="sec-18" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          18. Actores y Casos de Uso del Sistema
        </h4>
        <DiagramZoomButton
          diagramId="diag-casos-uso"
          label="Diagrama de Casos de Uso Boliviamar S.R.L."
        />
      </div>
      <div id={'diag-casos-uso'} className={'diagram-container'}>
        <MermaidDiagram id="diag-casos-uso" />
      </div>
      <div className={'mt-3'}>
        <h6 className={'fw-bold text-primary mb-2'}>
          Especificación del Caso de Uso Principal (CU-05: Registrar Salida con Validación):
        </h6>
        <ul className={'text-secondary small'}>
          <li>
            <strong>Actor:</strong> Encargado de Almacén / Administrador.
          </li>
          <li>
            <strong>Precondición:</strong> El usuario debe haber iniciado sesión y el almacén de
            origen debe contener juguetes registrados.
          </li>
          <li>
            <strong>Flujo Principal:</strong>
            <ol>
              <li>
                El usuario selecciona el almacén de origen, motivo y agrega los juguetes con sus
                cantidades.
              </li>
              <li>
                El sistema consulta las existencias en tiempo real de cada producto para dicho
                almacén.
              </li>
              <li>El usuario confirma el despacho.</li>
              <li>
                El sistema verifica atómicamente con bloqueo <code>FOR UPDATE</code> que cada
                producto tenga <code>stock_disponible &gt;= cantidad_solicitada</code>.
              </li>
              <li>
                El sistema descuenta las existencias, asienta la salida y genera los movimientos de
                Kardex correspondientes.
              </li>
              <li>Se emite el comprobante oficial de salida y se registra la auditoría.</li>
            </ol>
          </li>
          <li>
            <strong>Flujo Alternativo (Excepción):</strong> Si algún producto tiene stock
            insuficiente, el sistema interrumpe la transacción, realiza rollback y notifica al
            usuario con un mensaje detallado indicando el producto y las unidades faltantes.
          </li>
        </ul>
      </div>
    </section>
  )
}

export const section18 = {
  id: 'sec-18',
  title: '18. Actores y Casos de Uso del Sistema',
  Component: Section18,
}
