import { reportTeam } from '../../data/reportNav.js'

export function ReportTeam() {
  return (
    <div className="report-team card-custom" style={{ borderTop: '4px solid var(--color-morado)' }}>
      <h3 className="h5 fw-bold mb-3">
        <i className="bi bi-people-fill text-primary me-2" aria-hidden="true" />
        Integrantes del proyecto
      </h3>
      <ol className="row gy-2 mb-0 ps-4 text-secondary">
        {reportTeam.map((name) => (
          <li key={name} className="col-md-6">
            {name}
          </li>
        ))}
      </ol>
    </div>
  )
}
