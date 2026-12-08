import { formatMoney } from '../../lib/format.js'

export function SalesChart({ sales }) {
  const today = new Date()
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))
    return {
      key: date.toISOString().slice(0, 10),
      label: date.toLocaleDateString('es-BO', { weekday: 'short' }),
      day: date.getDate(),
      total: 0,
    }
  })

  sales.forEach((sale) => {
    const key = String(sale.fecha).slice(0, 10)
    const day = days.find((item) => item.key === key)
    if (day) day.total += Number(sale.total) || 0
  })

  const max = Math.max(1, ...days.map((day) => day.total))
  const total = days.reduce((sum, day) => sum + day.total, 0)

  return (
    <div className="ts-sales-chart">
      <div className="ts-sales-chart-head">
        <div>
          <span>Últimos 7 días</span>
          <strong>{formatMoney(total)}</strong>
        </div>
        <span className="ts-chart-legend">
          <i /> Ventas registradas
        </span>
      </div>
      <div className="ts-chart-bars">
        {days.map((day) => (
          <div className="ts-chart-bar" key={day.key}>
            <div className="ts-chart-track">
              <div
                className="ts-chart-fill"
                style={{ height: `${Math.max(4, Math.round((day.total / max) * 100))}%` }}
                title={`${day.key}: ${formatMoney(day.total)}`}
              />
            </div>
            <span>{day.label}</span>
            <small>{day.day}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
