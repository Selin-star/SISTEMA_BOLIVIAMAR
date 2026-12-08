import { MermaidDiagram } from '../../../components/report/MermaidDiagram.jsx'
import { DiagramZoomButton } from '../../../components/report/DiagramZoomButton.jsx'

export function Section17() {
  return (
    <section id="sec-17" className={''}>
      <div className={'d-flex justify-content-between align-items-center mb-3'}>
        <h4 className={'fw-bold text-dark border-start border-4 border-primary ps-3 mb-0'}>
          17. Diccionario de Datos y Modelo Entidad–Relación (MER)
        </h4>
        <DiagramZoomButton diagramId="diag-mer" label="Modelo Entidad-Relación Boliviamar S.R.L." />
      </div>
      <p className={'text-secondary small'}>
        El MER normalizado en Tercera Forma Normal (3FN) establece la separación de almacenes
        físicos, productos didácticos y el inventario centralizado en la tabla relacional{' '}
        <code>existencias</code> con clave única compuesta.
      </p>
      <div id={'diag-mer'} className={'diagram-container'}>
        <MermaidDiagram id="diag-mer" />
      </div>
    </section>
  )
}

export const section17 = {
  id: 'sec-17',
  title: '17. Diccionario de Datos y Modelo Entidad–Relación (MER)',
  Component: Section17,
}
