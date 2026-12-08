export function Icon({ name, className = '' }) {
  return <i className={`bi bi-${name}${className ? ` ${className}` : ''}`} aria-hidden="true" />
}
