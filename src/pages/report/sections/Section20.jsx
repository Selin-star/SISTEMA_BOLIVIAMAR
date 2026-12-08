import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section20() {
  return (
    <section id="sec-20" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          20. Diagrama de Actividades: Flujo Transaccional de Salidas
        </h4>
        <DiagramZoomButton
          diagramId="diag-actividades"
          label="Diagrama de Actividades de Salida de Inventario"
        />
      </div>
      <div id={'diag-actividades'} className={'diagram-container'}>
        <MermaidDiagram id="diag-actividades" />
      </div>
    </section>
  )
}

export const section20 = {
  id: 'sec-20',
  title: '20. Diagrama de Actividades: Flujo Transaccional de Salidas',
  Component: Section20,
}
