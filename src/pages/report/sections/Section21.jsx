import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section21() {
  return (
    <section id="sec-21" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          21. Diagramas de Secuencia y Estados
        </h4>
        <DiagramZoomButton
          diagramId="diag-secuencia"
          label="Diagrama de Secuencia y Estados de Stock"
        />
      </div>
      <div id={'diag-secuencia'} className={'diagram-container'}>
        <MermaidDiagram id="diag-secuencia" />
      </div>

      <div className={'mt-4 p-3 border rounded bg-white'}>
        <h6 className={'fw-bold text-primary mb-2'}>
          Máquina de Estados de la Existencia de un Juguete:
        </h6>
        <MermaidDiagram id="sec-21" />
      </div>
    </section>
  )
}

export const section21 = {
  id: 'sec-21',
  title: '21. Diagramas de Secuencia y Estados',
  Component: Section21,
}
