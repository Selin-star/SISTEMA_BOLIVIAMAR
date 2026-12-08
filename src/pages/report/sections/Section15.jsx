import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section15() {
  return (
    <section id="sec-15" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          15. Diagrama de Contexto
        </h4>
        <DiagramZoomButton
          diagramId="diag-contexto"
          label="Diagrama de Contexto del Sistema Boliviamar"
        />
      </div>
      <div id={'diag-contexto'} className={'diagram-container'}>
        <MermaidDiagram id="diag-contexto" />
      </div>
    </section>
  )
}

export const section15 = {
  id: 'sec-15',
  title: '15. Diagrama de Contexto',
  Component: Section15,
}
