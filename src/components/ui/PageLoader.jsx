export function PageLoader({ label = 'Cargando…' }) {
  return (
    <div className="ts-page-loader" role="status" aria-live="polite">
      <span className="ts-loader-toy" aria-hidden="true">
        🧸
      </span>
      <span className="ts-loader-spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}
