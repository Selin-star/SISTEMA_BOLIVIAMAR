import { useDiagramZoom } from '../../context/DiagramZoomContext.jsx'

export function DiagramZoomButton({ diagramId, label }) {
  const { openDiagram } = useDiagramZoom()

  return (
    <button
      className="btn btn-sm btn-outline-primary"
      type="button"
      data-tooltip={`Ampliar el diagrama: ${label || 'ver en pantalla completa'}`}
      onClick={() => openDiagram(diagramId, label)}
    >
      <i className="bi bi-arrows-fullscreen me-1" aria-hidden="true" /> Ampliar Diagrama
    </button>
  )
}
