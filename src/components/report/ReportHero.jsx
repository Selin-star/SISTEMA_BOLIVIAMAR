export function ReportHero() {
  return (
    <div
      className="report-hero"
      style={{
        background: 'linear-gradient(135deg, var(--color-morado) 0%, var(--color-azul) 100%)',
        color: '#fff',
      }}
    >
      <div className="d-flex align-items-center gap-2 mb-2">
        <span className="badge bg-white text-primary px-3 py-1 rounded-pill fw-bold">
          PROYECTO DE GRADO ACADÉMICO
        </span>
        <span className="badge bg-info text-dark px-3 py-1 rounded-pill fw-bold">
          MATERIA: ANÁLISIS Y DISEÑO DE SISTEMAS
        </span>
      </div>
      <h1 className="display-6 fw-bold mb-2">Informe Técnico y Diseño de Sistema</h1>
      <h2 className="h4 text-light fw-normal mb-3">
        Sistema Web de Gestión de Inventario de Juguetes — Boliviamar S.R.L.
      </h2>
      <p className="mb-0 text-white-50" style={{ maxWidth: 900 }}>
        Documentación integral correspondiente al Análisis Estructurado y Análisis Orientado a
        Objetos (Capítulos 1 al 22), con diagramación interactiva en Mermaid, especificación de
        requerimientos, modelo relacional, UML y arquitectura de software.
      </p>
    </div>
  )
}
