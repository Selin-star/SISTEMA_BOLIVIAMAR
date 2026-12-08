export function Kpi({ icon, label, value, hint, tone = 'red', valueStyle, action }) {
  return (
    <article className={`ts-kpi ts-kpi-${tone}`}>
      <div className="ts-kpi-top">
        {icon && <span className="ts-kpi-icon">{icon}</span>}
        {action && <div className="ts-kpi-action">{action}</div>}
      </div>
      <strong className="ts-kpi-value" style={valueStyle}>
        {value}
      </strong>
      <span className="ts-kpi-label">{label}</span>
      {hint && <small className="ts-kpi-hint">{hint}</small>}
    </article>
  )
}
