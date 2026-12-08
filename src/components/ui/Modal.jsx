import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export function Modal({ onClose, title, subtitle, size = 'md', footer, children }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div
      className="ts-modal-back"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={`ts-modal ts-modal-${size}`} role="dialog" aria-modal="true">
        {(title || subtitle) && (
          <header className="ts-modal-head">
            <div>
              {title && <h2>{title}</h2>}
              {subtitle && <p>{subtitle}</p>}
            </div>
            <button
              className="ts-modal-close"
              type="button"
              onClick={onClose}
              data-tooltip="Cerrar esta ventana"
              aria-label="Cerrar"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </header>
        )}
        <div className="ts-modal-body">{children}</div>
        {footer && <footer className="ts-modal-foot">{footer}</footer>}
      </div>
    </div>,
    document.body,
  )
}
