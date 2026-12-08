import { Button } from './Button.jsx'

export function EmptyState({ icon = '🧸', title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="ts-empty">
      <div className="ts-empty-icon" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {actionLabel &&
        (actionTo ? (
          <Button to={actionTo} variant="primary">
            {actionLabel}
          </Button>
        ) : (
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        ))}
    </div>
  )
}
