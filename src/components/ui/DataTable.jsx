export function DataTable({ headers, rows, emptyMessage, className = '', rowKey }) {
  return (
    <div className={`ts-table-wrap${className ? ` ${className}` : ''}`}>
      <table className="ts-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((cells, rowIndex) => (
              <tr key={rowKey ? rowKey(rowIndex) : rowIndex}>
                {cells.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={headers.length}>
                <div className="ts-empty-row">
                  <span aria-hidden="true">🧸</span>
                  <p>{emptyMessage || 'No hay registros para mostrar.'}</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
