import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../../styles/legacy/back-navigation.css'
import '../../styles/legacy/report-base.css'
import '../../styles/legacy/report-page.css'
import '../../styles/legacy/report-theme.css'
import '../../styles/legacy/team.css'
import '../../styles/legacy/diagram-zoom.css'
import { PartHeader } from '../../components/report/PartHeader.jsx'
import { ReportControls } from '../../components/report/ReportControls.jsx'
import { ReportHero } from '../../components/report/ReportHero.jsx'
import { ReportSidebar } from '../../components/report/ReportSidebar.jsx'
import { ReportTeam } from '../../components/report/ReportTeam.jsx'
import { DiagramZoomProvider } from '../../context/DiagramZoomContext.jsx'
import { reportSections } from './sections/index.js'

function ReportSections({ from, to }) {
  return reportSections.slice(from, to).map(({ id, Component }) => <Component key={id} />)
}

export function ReportPage() {
  const [searchParams] = useSearchParams()
  const activeSection = Number(searchParams.get('sec')) || null
  const [isLight, setIsLight] = useState(true)
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!activeSection) {
      window.scrollTo(0, 0)
      return undefined
    }

    const timer = window.setTimeout(() => {
      document.getElementById(`sec-${activeSection}`)?.scrollIntoView()
    }, 80)

    return () => window.clearTimeout(timer)
  }, [activeSection])

  const handleToggleMenu = () => {
    if (window.innerWidth <= 900) {
      setMobileOpen((open) => !open)
    } else {
      setCollapsed((value) => !value)
    }
  }

  const classNames = [
    'report-page',
    isLight && 'report-light',
    collapsed && 'report-collapsed',
    mobileOpen && 'report-mobile-open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <DiagramZoomProvider>
      <div className={classNames}>
        <ReportControls
          isLight={isLight}
          onToggleTheme={() => setIsLight((value) => !value)}
          onToggleMenu={handleToggleMenu}
        />

        <div className="report-layout">
          <ReportHero />
          <ReportTeam />

          <div className="report-grid">
            <ReportSidebar activeSection={activeSection} onNavigate={() => setMobileOpen(false)} />

            <div className="report-content">
              <div className="card-custom p-4 p-md-5 mb-4">
                <PartHeader part="PARTE I" title="Generalidades y Marco Teórico" />
                <ReportSections from={0} to={12} />
              </div>

              <div className="card-custom p-4 p-md-5 mb-4">
                <PartHeader part="PARTE II" title="Análisis y Diseño Estructurado" />
                <ReportSections from={12} to={17} />
              </div>

              <div className="card-custom p-4 p-md-5 mb-4">
                <PartHeader
                  part="PARTE III"
                  title="Análisis y Diseño Orientado a Objetos (OOA/OOD)"
                />
                <ReportSections from={17} to={22} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DiagramZoomProvider>
  )
}
