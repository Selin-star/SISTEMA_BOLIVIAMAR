export function PartHeader({ part, title }) {
  return (
    <div className="border-bottom pb-3 mb-4">
      <span
        className="badge bg-purple-subtle text-primary px-3 py-1 rounded-pill fw-bold"
        style={{
          backgroundColor: 'var(--color-morado-light)',
          color: 'var(--color-morado-dark)',
        }}
      >
        {part}
      </span>
      <h2 className="fw-bold mt-2 text-primary">{title}</h2>
    </div>
  )
}
