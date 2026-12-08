import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatDate, initials, roleInfo } from '../lib/auth.js'
import { Button } from '../components/ui/Button.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { PageHeading } from '../components/ui/PageHeading.jsx'
import { Pill } from '../components/ui/Pill.jsx'

export function ProfilePage() {
  const { currentUser, updateProfile, changePassword } = useAuth()
  const { showToast } = useToast()
  const role = roleInfo(currentUser.rol)

  const [profile, setProfile] = useState({
    nombre: currentUser.nombre,
    correo: currentUser.correo,
    telefono: currentUser.telefono || '',
    direccion: currentUser.direccion || '',
  })
  const [profileErrors, setProfileErrors] = useState({})
  const [profileLoading, setProfileLoading] = useState(false)

  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [passwordErrors, setPasswordErrors] = useState({})
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [showPasswords, setShowPasswords] = useState(false)

  const updateProfileField = (field) => (event) => {
    setProfile((current) => ({ ...current, [field]: event.target.value }))
    setProfileErrors((current) => ({ ...current, [field]: '' }))
  }

  const handleProfile = async (event) => {
    event.preventDefault()
    setProfileLoading(true)
    const result = await updateProfile(currentUser.id, profile)
    setProfileLoading(false)
    if (!result.ok) {
      setProfileErrors(result.errors || {})
      showToast(result.error || 'No se pudieron guardar los cambios')
      return
    }
    showToast('Perfil actualizado correctamente')
  }

  const handlePassword = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!passwords.current) nextErrors.current = 'Ingresa tu contraseña actual.'
    if (passwords.next.length < 6) {
      nextErrors.next = 'La nueva contraseña debe tener al menos 6 caracteres.'
    }
    if (passwords.next !== passwords.confirm) {
      nextErrors.confirm = 'Las contraseñas no coinciden.'
    }
    setPasswordErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setPasswordLoading(true)
    const result = await changePassword(currentUser.id, passwords.current, passwords.next)
    setPasswordLoading(false)
    if (!result.ok) {
      setPasswordErrors({ current: result.error })
      return
    }
    setPasswords({ current: '', next: '', confirm: '' })
    showToast('Contraseña actualizada correctamente')
  }

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Mi cuenta"
        title="Mi perfil"
        subtitle="Administra tus datos personales y la seguridad de tu cuenta."
        icon={<Icon name="person-circle" />}
      />

      <div className="ts-profile-layout">
        <aside className="ts-card ts-profile-card">
          <div className="ts-profile-card-head">
            <span className={`ts-avatar ts-avatar-xl ts-avatar-${role.tone}`}>
              {initials(currentUser.nombre)}
            </span>
            <h2>{currentUser.nombre}</h2>
            <span className="ts-profile-username">@{currentUser.usuario}</span>
            <Pill tone={role.tone}>{role.label}</Pill>
          </div>
          <div className="ts-card-body">
            <ul className="ts-profile-list">
              <li>
                <Icon name="envelope" />
                <span>{currentUser.correo}</span>
              </li>
              <li>
                <Icon name="telephone" />
                <span>{currentUser.telefono || 'Sin teléfono'}</span>
              </li>
              <li>
                <Icon name="geo-alt" />
                <span>{currentUser.direccion || 'Sin dirección'}</span>
              </li>
              <li>
                <Icon name="calendar3" />
                <span>Miembro desde {formatDate(currentUser.creadoEn)}</span>
              </li>
              <li>
                <Icon name="clock-history" />
                <span>Último acceso: {formatDate(currentUser.ultimoAcceso)}</span>
              </li>
            </ul>
            {currentUser.rol === 'cliente' && (
              <div className="ts-profile-links">
                <Link to="/mis-compras" data-tooltip="Consultar el historial de tus pedidos">
                  <Icon name="receipt" /> Mis compras
                </Link>
                <Link to="/carrito" data-tooltip="Revisar los productos de tu carrito">
                  <Icon name="cart3" /> Mi carrito
                </Link>
              </div>
            )}
          </div>
        </aside>

        <div className="ts-profile-forms">
          <form className="ts-card ts-form" onSubmit={handleProfile} noValidate>
            <header className="ts-card-head">
              <div className="ts-card-title">
                <span className="ts-card-icon">
                  <Icon name="person-gear" />
                </span>
                <div>
                  <h2>Datos personales</h2>
                  <p>Mantén tu información de contacto actualizada.</p>
                </div>
              </div>
            </header>
            <div className="ts-card-body">
              <div className="ts-form-grid">
                <div className={`ts-field${profileErrors.nombre ? ' has-error' : ''}`}>
                  <label htmlFor="pf-nombre">Nombre completo</label>
                  <input
                    id="pf-nombre"
                    type="text"
                    value={profile.nombre}
                    data-tooltip="Actualiza tu nombre y apellido"
                    onChange={updateProfileField('nombre')}
                  />
                  {profileErrors.nombre && <p className="ts-field-error">{profileErrors.nombre}</p>}
                </div>
                <div className="ts-field">
                  <label htmlFor="pf-usuario">Usuario</label>
                  <input
                    id="pf-usuario"
                    type="text"
                    value={currentUser.usuario}
                    data-tooltip="El nombre de usuario no se puede cambiar"
                    readOnly
                    disabled
                  />
                </div>
                <div className={`ts-field${profileErrors.correo ? ' has-error' : ''}`}>
                  <label htmlFor="pf-correo">Correo electrónico</label>
                  <input
                    id="pf-correo"
                    type="email"
                    value={profile.correo}
                    data-tooltip="Correo de contacto de tu cuenta"
                    onChange={updateProfileField('correo')}
                  />
                  {profileErrors.correo && <p className="ts-field-error">{profileErrors.correo}</p>}
                </div>
                <div className={`ts-field${profileErrors.telefono ? ' has-error' : ''}`}>
                  <label htmlFor="pf-telefono">Teléfono</label>
                  <input
                    id="pf-telefono"
                    type="tel"
                    value={profile.telefono}
                    data-tooltip="Teléfono para coordinar tus entregas"
                    onChange={updateProfileField('telefono')}
                  />
                  {profileErrors.telefono && (
                    <p className="ts-field-error">{profileErrors.telefono}</p>
                  )}
                </div>
                <div className="ts-field ts-field-full">
                  <label htmlFor="pf-direccion">Dirección</label>
                  <input
                    id="pf-direccion"
                    type="text"
                    value={profile.direccion}
                    data-tooltip="Dirección donde recibirás tus pedidos"
                    onChange={updateProfileField('direccion')}
                  />
                </div>
              </div>
              <div className="ts-form-actions">
                <Button
                  variant="primary"
                  type="submit"
                  disabled={profileLoading}
                  data-tooltip={
                    profileLoading ? 'Guardando tus datos' : 'Guardar los cambios de tu perfil'
                  }
                >
                  <Icon name={profileLoading ? 'hourglass-split' : 'check2'} />
                  {profileLoading ? 'Guardando…' : 'Guardar cambios'}
                </Button>
              </div>
            </div>
          </form>

          <form className="ts-card ts-form" onSubmit={handlePassword} noValidate>
            <header className="ts-card-head">
              <div className="ts-card-title">
                <span className="ts-card-icon">
                  <Icon name="shield-lock" />
                </span>
                <div>
                  <h2>Seguridad de la cuenta</h2>
                  <p>Cambia tu contraseña periódicamente.</p>
                </div>
              </div>
              <button
                className="ts-btn ts-btn-ghost ts-btn-sm"
                type="button"
                onClick={() => setShowPasswords((value) => !value)}
                data-tooltip={showPasswords ? 'Ocultar las contraseñas' : 'Mostrar las contraseñas'}
              >
                <Icon name={showPasswords ? 'eye-slash' : 'eye'} />
                {showPasswords ? 'Ocultar' : 'Mostrar'}
              </button>
            </header>
            <div className="ts-card-body">
              <div className="ts-form-grid">
                <div className={`ts-field ts-field-full${passwordErrors.current ? ' has-error' : ''}`}>
                  <label htmlFor="pf-current">Contraseña actual</label>
                  <input
                    id="pf-current"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={passwords.current}
                    data-tooltip="Escribe tu contraseña actual"
                    onChange={(event) => {
                      setPasswords((current) => ({ ...current, current: event.target.value }))
                      setPasswordErrors((current) => ({ ...current, current: '' }))
                    }}
                  />
                  {passwordErrors.current && (
                    <p className="ts-field-error">{passwordErrors.current}</p>
                  )}
                </div>
                <div className={`ts-field${passwordErrors.next ? ' has-error' : ''}`}>
                  <label htmlFor="pf-next">Nueva contraseña</label>
                  <input
                    id="pf-next"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={passwords.next}
                    data-tooltip="Mínimo 6 caracteres"
                    onChange={(event) => {
                      setPasswords((current) => ({ ...current, next: event.target.value }))
                      setPasswordErrors((current) => ({ ...current, next: '' }))
                    }}
                  />
                  {passwordErrors.next && <p className="ts-field-error">{passwordErrors.next}</p>}
                </div>
                <div className={`ts-field${passwordErrors.confirm ? ' has-error' : ''}`}>
                  <label htmlFor="pf-confirm">Repetir nueva contraseña</label>
                  <input
                    id="pf-confirm"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={passwords.confirm}
                    data-tooltip="Repite la nueva contraseña"
                    onChange={(event) => {
                      setPasswords((current) => ({ ...current, confirm: event.target.value }))
                      setPasswordErrors((current) => ({ ...current, confirm: '' }))
                    }}
                  />
                  {passwordErrors.confirm && (
                    <p className="ts-field-error">{passwordErrors.confirm}</p>
                  )}
                </div>
              </div>
              <div className="ts-form-actions">
                <Button
                  variant="primary"
                  type="submit"
                  disabled={passwordLoading}
                  data-tooltip={
                    passwordLoading
                      ? 'Actualizando tu contraseña'
                      : 'Actualizar la contraseña de tu cuenta'
                  }
                >
                  <Icon name={passwordLoading ? 'hourglass-split' : 'shield-check'} />
                  {passwordLoading ? 'Actualizando…' : 'Actualizar contraseña'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
