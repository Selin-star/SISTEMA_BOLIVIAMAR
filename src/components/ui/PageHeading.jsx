export function PageHeading({ eyebrow, title, subtitle, action, icon }) {
  return (
    <header className="ts-page-head">
      <div>
        {eyebrow && <span className="ts-eyebrow">{eyebrow}</span>}
        <h1>
          {icon && <span className="ts-page-icon">{icon}</span>}
          {title}
        </h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="ts-page-action">{action}</div>}
    </header>
  )
}
