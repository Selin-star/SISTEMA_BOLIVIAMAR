import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section16() {
  return (
    <section id="sec-16" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          16. Diagrama de Flujo de Datos (DFD Nivel 0 y Nivel 1)
        </h4>
        <DiagramZoomButton diagramId="diag-dfd1" label="Diagrama DFD Nivel 1 Boliviamar S.R.L." />
      </div>
      <div id={'diag-dfd1'} className={'diagram-container'}>
        <MermaidDiagram id="diag-dfd1" />
      </div>
    </section>
  )
}

export const section16 = {
  id: 'sec-16',
  title: '16. Diagrama de Flujo de Datos (DFD Nivel 0 y Nivel 1)',
  Component: Section16,
}
