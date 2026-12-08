import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section19() {
  return (
    <section id="sec-19" className={'mb-5'}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          19. Diagrama de Clases UML Completo
        </h4>
        <DiagramZoomButton
          diagramId="diag-clases-uml"
          label="Diagrama de Clases UML Boliviamar S.R.L."
        />
      </div>
      <p className={'text-secondary small'}>
        Diagrama exhaustivo que refleja la arquitectura orientada a objetos: clases del dominio,
        atributos con tipo de dato y visibilidad (<code>+</code> pública, <code>-</code> privada),
        métodos de negocio, multiplicidades, agregación y composición.
      </p>
      <div id={'diag-clases-uml'} className={'diagram-container'}>
        <MermaidDiagram id="diag-clases-uml" />
      </div>
    </section>
  )
}

export const section19 = {
  id: 'sec-19',
  title: '19. Diagrama de Clases UML Completo',
  Component: Section19,
}
