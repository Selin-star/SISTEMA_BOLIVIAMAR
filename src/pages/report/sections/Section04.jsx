import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section04() {
  return (
    <section id="sec-4" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          4. Árbol de Problemas
        </h4>
        <DiagramZoomButton
          diagramId="diag-arbol-problemas"
          label="Árbol de Problemas de Boliviamar S.R.L."
        />
      </div>
      <div id={'diag-arbol-problemas'} className={'diagram-container'}>
        <MermaidDiagram id="diag-arbol-problemas" />
      </div>
    </section>
  )
}

export const section04 = {
  id: 'sec-4',
  title: '4. Árbol de Problemas',
  Component: Section04,
}
