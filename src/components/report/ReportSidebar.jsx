import { Link } from 'react-router-dom'
import { reportGroups } from '../../data/reportNav.js'
import { reportGuideEntries } from '../../data/sectionGuide.js'
import { useSectionGuide } from '../../context/SectionGuideContext.jsx'

export function ReportSidebar({ activeSection, onNavigate }) {
  const { scheduleGuide, showGuide, closeGuide } = useSectionGuide()

  const guideProps = (entry) => ({
    onMouseEnter: () => scheduleGuide(entry),
    onMouseLeave: closeGuide,
    onFocus: () => showGuide(entry),
    onBlur: closeGuide,
  })

  return (
    <div className="report-sidebar">
      <div
        className="report-sidebar-inner"
        style={{ top: 80, maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' }}
      >
        <div className="report-brand">
          <div className="report-brand-icon" aria-hidden="true">
            🧸
          </div>
          <strong>BOLIVIAMAR</strong>
          <small>S.R.L. · Inventario de juguetes</small>
        </div>

        <Link
          className="report-home"
          to="/inicio"
          onClick={onNavigate}
          data-tooltip="Volver a la tienda principal"
        >
          🏠 &nbsp; Inicio del sistema
        </Link>
        <div className="report-menu-title">📚 &nbsp; Documentación académica</div>

        <div className="report-index">
          {reportGroups.map((group) => (
            <div key={group.title}>
              <span className="report-group-heading" style={{ fontSize: '0.8rem' }}>
                {group.title}
              </span>
              {group.items.map((item) => (
                <Link
                  key={item.section}
                  className={`report-link${activeSection === item.section ? ' active' : ''}`}
                  to={`/informe?sec=${item.section}`}
                  data-tooltip={`Ir a la sección ${item.section}: ${item.label}`}
                  onClick={() => {
                    closeGuide()
                    onNavigate()
                  }}
                  {...guideProps(reportGuideEntries[item.section - 1])}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
