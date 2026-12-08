import { useNavigate } from 'react-router-dom'

export function BackButton() {
  const navigate = useNavigate()

  const handleBack = () => {
    const index = window.history.state?.idx ?? 0
    if (index > 0) {
      navigate(-1)
    } else {
      navigate('/inicio')
    }
  }

  return (
    <button
      className="boli-back"
      type="button"
      aria-label="Volver a la página anterior"
      data-tooltip="Volver a la página anterior"
      onClick={handleBack}
    >
      <i className="bi bi-arrow-left" aria-hidden="true" />
    </button>
  )
}
