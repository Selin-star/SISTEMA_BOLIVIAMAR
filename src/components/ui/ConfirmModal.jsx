import { Button } from './Button.jsx'
import { Modal } from './Modal.jsx'

export function ConfirmModal({
  title = 'Confirmar acción',
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  tone = 'danger',
  onConfirm,
  onClose,
  loading = false,
}) {
  return (
    <Modal onClose={onClose} title={title} size="sm">
      <p className="ts-confirm-text">{message}</p>
      <div className="ts-modal-actions">
        <Button
          variant="light"
          onClick={onClose}
          disabled={loading}
          data-tooltip="Cancelar y cerrar sin cambios"
        >
          {cancelLabel}
        </Button>
        <Button
          variant={tone === 'danger' ? 'danger' : 'primary'}
          onClick={onConfirm}
          disabled={loading}
          data-tooltip={loading ? 'Procesando la operación' : confirmLabel}
        >
          {loading ? 'Procesando…' : confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
