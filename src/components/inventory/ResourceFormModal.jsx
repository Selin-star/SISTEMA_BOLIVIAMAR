import { useInventory } from '../../context/InventoryContext.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Modal } from '../ui/Modal.jsx'

function FormField({ field, value, collections }) {
  const { name, label, type, required, placeholder, full, options } = field
  const isCollectionSelect = type === 'categorias' || type === 'almacenes'
  const isStaticSelect = type === 'select'
  const isCheckbox = type === 'checkbox'

  if (isCheckbox) {
    return (
      <label className={`ts-check ts-field-full${full ? ' is-full' : ''}`}>
        <input
          name={name}
          type="checkbox"
          defaultChecked={Boolean(value ?? (name === 'activo' ? true : false))}
          data-tooltip={label}
        />
        <span>{label}</span>
      </label>
    )
  }

  return (
    <div className={`ts-field${full ? ' ts-field-full' : ''}`}>
      <label htmlFor={`rf-${name}`}>{label}</label>
      {isCollectionSelect ? (
        <select
          id={`rf-${name}`}
          name={name}
          defaultValue={value ?? ''}
          required={required}
          data-tooltip={`Selecciona ${label.toLowerCase()}`}
        >
          <option value="">Seleccionar…</option>
          {collections[type].map((option) => (
            <option key={option.id} value={option.id}>
              {option.nombre}
            </option>
          ))}
        </select>
      ) : isStaticSelect ? (
        <select
          id={`rf-${name}`}
          name={name}
          defaultValue={value ?? options?.[0]?.value ?? ''}
          data-tooltip={`Selecciona ${label.toLowerCase()}`}
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={`rf-${name}`}
          name={name}
          defaultValue={value ?? ''}
          required={required}
          placeholder={placeholder}
          data-tooltip={placeholder || label}
          rows="3"
        />
      ) : (
        <input
          id={`rf-${name}`}
          name={name}
          type={type}
          defaultValue={value ?? ''}
          required={required}
          placeholder={placeholder}
          data-tooltip={placeholder || label}
          min={type === 'number' ? 0 : undefined}
          step={type === 'number' ? (name === 'precio' ? '0.01' : '1') : undefined}
          maxLength={name === 'emoji' ? 4 : undefined}
        />
      )}
    </div>
  )
}

export function ResourceFormModal({ type, id, onClose }) {
  const { state, resourceTypes, byId, saveResource } = useInventory()
  const config = resourceTypes[type]
  const record = id ? byId(type, id) : null

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const values = {}

    config.fields.forEach((field) => {
      if (field.type === 'checkbox') {
        values[field.name] = form.get(field.name) === 'on'
        return
      }
      const raw = form.get(field.name)
      const isCollectionSelect = field.type === 'categorias' || field.type === 'almacenes'
      if (field.type === 'number' || isCollectionSelect) {
        values[field.name] = Number(raw)
      } else {
        values[field.name] = String(raw ?? '').trim()
      }
    })

    if (saveResource(type, values, id)) onClose()
  }

  return (
    <Modal
      onClose={onClose}
      title={`${record ? 'Editar' : 'Nuevo'} registro · ${config.heading}`}
      subtitle={config.description}
      size="lg"
    >
      <form className="ts-form" onSubmit={handleSubmit}>
        <div className="ts-form-grid">
          {config.fields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              value={record?.[field.name]}
              collections={state}
            />
          ))}
        </div>
        <div className="ts-modal-actions">
          <button
            className="ts-btn ts-btn-light"
            type="button"
            onClick={onClose}
            data-tooltip="Descartar los cambios y cerrar"
          >
            Cancelar
          </button>
          <button
            className="ts-btn ts-btn-primary"
            type="submit"
            data-tooltip={record ? 'Guardar los cambios del registro' : 'Crear el nuevo registro'}
          >
            <Icon name="check2" /> {record ? 'Guardar cambios' : 'Crear registro'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
