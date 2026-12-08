import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLES } from '../../data/users.js'
import { useToast } from '../../context/ToastContext.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Modal } from '../ui/Modal.jsx'

const emptyForm = {
  nombre: '',
  usuario: '',
  correo: '',
  telefono: '',
  direccion: '',
  rol: 'cliente',
  estado: 'activo',
}

export function UserFormModal({ user, defaultRole = 'cliente', onClose, onSaved }) {
  const { currentUser, createUser, updateUser } = useAuth()
  const { showToast } = useToast()
  const isEditing = Boolean(user)
  const isSelf = user?.id === currentUser?.id

  const [form, setForm] = useState(() =>
    user
      ? {
          nombre: user.nombre,
          usuario: user.usuario,
          correo: user.correo,
          telefono: user.telefono || '',
          direccion: user.direccion || '',
          rol: user.rol,
          estado: user.estado || 'activo',
        }
      : { ...emptyForm, rol: defaultRole },
  )
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!isEditing && password.length < 6) {
      nextErrors.password = 'La contraseña inicial debe tener al menos 6 caracteres.'
    }
    if (isEditing && password && password.length < 6) {
      nextErrors.password = 'La nueva contraseña debe tener al menos 6 caracteres.'
    }
    if (password && password !== confirm) {
      nextErrors.confirm = 'Las contraseñas no coinciden.'
    }
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    const result = isEditing
      ? await updateUser(user.id, form, password)
      : await createUser(form, password)
    setLoading(false)

    if (!result.ok) {
      setErrors(result.errors || {})
      setFormError(result.error || 'No se pudo guardar el usuario.')
      return
    }

    showToast(isEditing ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente')
    onSaved?.()
    onClose()
  }

  return (
    <Modal
      onClose={onClose}
      title={isEditing ? 'Editar usuario' : 'Nuevo usuario'}
      subtitle={
        isEditing
          ? 'Actualiza los datos, el rol o el estado de la cuenta.'
          : 'Crea una cuenta de administrador, empleado o cliente.'
      }
      size="lg"
    >
      <form className="ts-form" onSubmit={handleSubmit} noValidate>
        <div className="ts-form-grid">
          <div className={`ts-field${errors.nombre ? ' has-error' : ''}`}>
            <label htmlFor="uf-nombre">Nombre completo</label>
            <input
              id="uf-nombre"
              type="text"
              value={form.nombre}
              data-tooltip="Nombre completo de la persona"
              onChange={update('nombre')}
            />
            {errors.nombre && <p className="ts-field-error">{errors.nombre}</p>}
          </div>
          <div className={`ts-field${errors.usuario ? ' has-error' : ''}`}>
            <label htmlFor="uf-usuario">Usuario</label>
            <input
              id="uf-usuario"
              type="text"
              value={form.usuario}
              data-tooltip="Nombre de usuario para iniciar sesión"
              onChange={update('usuario')}
              autoComplete="off"
            />
            {errors.usuario && <p className="ts-field-error">{errors.usuario}</p>}
          </div>
          <div className={`ts-field${errors.correo ? ' has-error' : ''}`}>
            <label htmlFor="uf-correo">Correo electrónico</label>
            <input
              id="uf-correo"
              type="email"
              value={form.correo}
              data-tooltip="Correo de contacto de la cuenta"
              onChange={update('correo')}
            />
            {errors.correo && <p className="ts-field-error">{errors.correo}</p>}
          </div>
          <div className={`ts-field${errors.telefono ? ' has-error' : ''}`}>
            <label htmlFor="uf-telefono">Teléfono</label>
            <input
              id="uf-telefono"
              type="tel"
              value={form.telefono}
              data-tooltip="Teléfono de contacto"
              onChange={update('telefono')}
            />
            {errors.telefono && <p className="ts-field-error">{errors.telefono}</p>}
          </div>
          <div className={`ts-field${errors.rol ? ' has-error' : ''}`}>
            <label htmlFor="uf-rol">Rol</label>
            <select
              id="uf-rol"
              value={form.rol}
              data-tooltip="El rol define los permisos de la cuenta"
              onChange={update('rol')}
              disabled={isSelf}
            >
              {Object.values(ROLES).map((role) => (
                <option key={role.id} value={role.id}>
                  {role.label}
                </option>
              ))}
            </select>
            {isSelf && <p className="ts-field-hint">No puedes cambiar tu propio rol.</p>}
            {errors.rol && <p className="ts-field-error">{errors.rol}</p>}
          </div>
          <div className="ts-field">
            <label htmlFor="uf-estado">Estado</label>
            <select
              id="uf-estado"
              value={form.estado}
              data-tooltip="Activa o desactiva el acceso de la cuenta"
              onChange={update('estado')}
              disabled={isSelf}
            >
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
            </select>
            {isSelf && <p className="ts-field-hint">No puedes desactivar tu propia cuenta.</p>}
          </div>
          <div className="ts-field ts-field-full">
            <label htmlFor="uf-direccion">Dirección</label>
            <input
              id="uf-direccion"
              type="text"
              value={form.direccion}
              data-tooltip="Dirección de entrega o contacto"
              onChange={update('direccion')}
            />
          </div>
          <div className={`ts-field${errors.password ? ' has-error' : ''}`}>
            <label htmlFor="uf-password">
              {isEditing ? 'Nueva contraseña (opcional)' : 'Contraseña inicial'}
            </label>
            <div className="ts-input-icon">
              <Icon name="lock" />
              <input
                id="uf-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                data-tooltip="Mínimo 6 caracteres"
                onChange={(event) => {
                  setPassword(event.target.value)
                  setErrors((current) => ({ ...current, password: '' }))
                }}
                autoComplete="new-password"
                placeholder={isEditing ? 'Dejar en blanco para conservar' : 'Mínimo 6 caracteres'}
              />
              <button
                className="ts-password-toggle"
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                data-tooltip={showPassword ? 'Ocultar la contraseña' : 'Mostrar la contraseña'}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                <Icon name={showPassword ? 'eye-slash' : 'eye'} />
              </button>
            </div>
            {errors.password && <p className="ts-field-error">{errors.password}</p>}
          </div>
          <div className={`ts-field${errors.confirm ? ' has-error' : ''}`}>
            <label htmlFor="uf-confirm">Confirmar contraseña</label>
            <input
              id="uf-confirm"
              type={showPassword ? 'text' : 'password'}
              value={confirm}
              data-tooltip="Repite la misma contraseña"
              onChange={(event) => {
                setConfirm(event.target.value)
                setErrors((current) => ({ ...current, confirm: '' }))
              }}
              autoComplete="new-password"
              placeholder="Repite la contraseña"
            />
            {errors.confirm && <p className="ts-field-error">{errors.confirm}</p>}
          </div>
        </div>

        {formError && (
          <div className="ts-alert ts-alert-error" role="alert">
            <Icon name="exclamation-triangle" />
            <span>{formError}</span>
          </div>
        )}

        <div className="ts-modal-actions">
          <button
            className="ts-btn ts-btn-light"
            type="button"
            onClick={onClose}
            disabled={loading}
            data-tooltip="Descartar los cambios y cerrar"
          >
            Cancelar
          </button>
          <button
            className="ts-btn ts-btn-primary"
            type="submit"
            disabled={loading}
            data-tooltip={
              loading
                ? 'Guardando los datos del usuario'
                : isEditing
                  ? 'Guardar los cambios de la cuenta'
                  : 'Crear la nueva cuenta de usuario'
            }
          >
            <Icon name={loading ? 'hourglass-split' : 'check2'} />
            {loading ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Crear usuario'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
