export function Card({ title, subtitle, action, icon, className = '', children }) {
  return (
    <section className={`ts-card${className ? ` ${className}` : ''}`}>
      {(title || action) && (
        <header className="ts-card-head">
          <div className="ts-card-title">
            {icon && <span className="ts-card-icon">{icon}</span>}
            <div>
              {title && <h2>{title}</h2>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>
          {action && <div className="ts-card-action">{action}</div>}
        </header>
      )}
      <div className="ts-card-body">{children}</div>
    </section>
  )
}
