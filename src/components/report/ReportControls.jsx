import { useState } from 'react'
import { prepareDiagramsForPrint } from '../../lib/reportPrint.js'
import { BackButton } from '../layout/BackButton.jsx'

export function ReportControls({ isLight, onToggleTheme, onToggleMenu }) {
  const [preparing, setPreparing] = useState(false)

  const handlePrint = async () => {
    setPreparing(true)
    await prepareDiagramsForPrint()
    setPreparing(false)
    window.print()
  }

  return (
    <div className="report-controls">
      <BackButton />
      <button
        type="button"
        id="report-menu-toggle"
        aria-label="Mostrar u ocultar menú"
        data-tooltip="Mostrar u ocultar el índice del informe"
        onClick={onToggleMenu}
      >
        ☰
      </button>
      <span>Informe académico · BOLIVIAMAR</span>
      <div className="report-controls-right">
        <button
          type="button"
          id="report-theme-toggle"
          aria-label="Cambiar tema"
          data-tooltip={isLight ? 'Activar el tema oscuro' : 'Activar el tema claro'}
          onClick={onToggleTheme}
        >
          {isLight ? '☀️' : '🌙'}
        </button>
        <button
          type="button"
          id="report-print"
          data-tooltip="Imprimir o guardar el informe en PDF"
          disabled={preparing}
          onClick={handlePrint}
        >
          {preparing ? 'Preparando…' : '🖨 Imprimir'}
        </button>
      </div>
    </div>
  )
}
