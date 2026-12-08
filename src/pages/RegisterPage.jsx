import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { homeForRole, isValidEmail, isValidUsuario, normalizeText } from '../lib/auth.js'
import { Icon } from '../components/ui/Icon.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { RainbowLogo } from '../components/ui/RainbowLogo.jsx'

const initialForm = {
  nombre: '',
  usuario: '',
  correo: '',
  telefono: '',
  direccion: '',
  password: '',
  confirm: '',
}

export function RegisterPage() {
  const { currentUser, registerClient } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [terms, setTerms] = useState(false)
  const [loading, setLoading] = useState(false)

  if (currentUser) {
    return <Navigate to={homeForRole(currentUser.rol)} replace />
  }

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (normalizeText(form.nombre).length < 3) nextErrors.nombre = 'Ingresa tu nombre completo.'
    if (!isValidUsuario(form.usuario)) {
      nextErrors.usuario = 'El usuario debe tener entre 3 y 24 caracteres, sin espacios.'
    }
    if (!isValidEmail(form.correo)) nextErrors.correo = 'Ingresa un correo electrónico válido.'
    if (form.password.length < 6) {
      nextErrors.password = 'La contraseña debe tener al menos 6 caracteres.'
    }
    if (form.confirm !== form.password) nextErrors.confirm = 'Las contraseñas no coinciden.'
    if (!terms) nextErrors.terms = 'Debes aceptar los términos para crear tu cuenta.'

    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    const result = await registerClient(form, form.password)
    setLoading(false)

    if (!result.ok) {
      setErrors(result.errors || {})
      setFormError(result.error || 'No se pudo crear la cuenta. Revisa los datos.')
      return
    }

    navigate('/mi-cuenta', { replace: true })
  }

  return (
    <div className="ts-auth-page ts-auth-page-register">
      <aside className="ts-auth-visual">
        <div className="ts-auth-blob ts-auth-blob-one" aria-hidden="true" />
        <div className="ts-auth-blob ts-auth-blob-two" aria-hidden="true" />
        <div className="ts-auth-toys" aria-hidden="true">
          <ProductThumb
            product={{ codigo: 'JUG-007', nombre: 'Oso de peluche gigante', emoji: '🧸' }}
            className="ts-auth-toy ts-auth-toy-bear"
            decorative
          />
          <ProductThumb
            product={{ codigo: 'JUG-002', nombre: 'Rompecabezas de animales', emoji: '🧩' }}
            className="ts-auth-toy ts-auth-toy-puzzle"
            decorative
          />
          <ProductThumb
            product={{ codigo: 'JUG-011', nombre: 'Avión a control remoto', emoji: '🚀' }}
            className="ts-auth-toy ts-auth-toy-rocket"
            decorative
          />
          <ProductThumb
            product={{ codigo: 'JUG-004', nombre: 'Pelotas sensoriales', emoji: '⚽' }}
            className="ts-auth-toy ts-auth-toy-ball"
            decorative
          />
        </div>

        <Link className="ts-auth-brand" to="/inicio" data-tooltip="Volver a la página principal">
          <span className="ts-auth-brand-logo">
            <RainbowLogo title="Logotipo oficial de BOLIVIAMAR" />
          </span>
          <span>
            <strong>BOLIVIAMAR</strong>
            <small>Juguetería &amp; regalos</small>
          </span>
        </Link>

        <div className="ts-auth-copy">
          <span className="ts-eyebrow">Crea tu cuenta</span>
          <h1>
            Un universo de juguetes te está <em>esperando</em>.
          </h1>
          <p>
            Regístrate para guardar tus favoritos, comprar en línea y revisar el historial de tus
            pedidos desde cualquier dispositivo.
          </p>
          <ul className="ts-auth-perks">
            <li>
              <span>
                <Icon name="bag-heart" />
              </span>
              Compra rápida y seguimiento de tus pedidos.
            </li>
            <li>
              <span>
                <Icon name="gift" />
              </span>
              Ideas de regalo para cada edad.
            </li>
            <li>
              <span>
                <Icon name="shield-check" />
              </span>
              Tus datos se mantienen en este dispositivo.
            </li>
          </ul>
        </div>

        <p className="ts-auth-foot">
          <Icon name="stars" /> Cuentas de cliente gratuitas y sin complicaciones.
        </p>
      </aside>

      <section className="ts-auth-panel">
        <div className="ts-auth-card ts-auth-card-wide">
          <div className="ts-auth-card-head">
            <span className="ts-auth-card-logo">
              <RainbowLogo title="Logotipo oficial de BOLIVIAMAR" />
            </span>
            <span className="ts-eyebrow">Nueva cuenta de cliente</span>
            <h2>Crear cuenta</h2>
            <p>Completa tus datos para empezar a comprar en BOLIVIAMAR.</p>
          </div>

          <form className="ts-form" noValidate onSubmit={handleSubmit}>
            <div className="ts-form-grid">
              <div className={`ts-field${errors.nombre ? ' has-error' : ''}`}>
                <label htmlFor="reg-nombre">Nombre completo</label>
                <div className="ts-input-icon">
                  <Icon name="person" />
                  <input
                    id="reg-nombre"
                    type="text"
                    autoComplete="name"
                    placeholder="Tu nombre y apellido"
                    value={form.nombre}
                    data-tooltip="Escribe tu nombre y apellido"
                    onChange={update('nombre')}
                  />
                </div>
                {errors.nombre && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.nombre}
                  </p>
                )}
              </div>

              <div className={`ts-field${errors.usuario ? ' has-error' : ''}`}>
                <label htmlFor="reg-usuario">Nombre de usuario</label>
                <div className="ts-input-icon">
                  <Icon name="person-badge" />
                  <input
                    id="reg-usuario"
                    type="text"
                    autoComplete="username"
                    placeholder="ej. carlos.mamani"
                    value={form.usuario}
                    data-tooltip="Entre 3 y 24 caracteres, sin espacios"
                    onChange={update('usuario')}
                  />
                </div>
                {errors.usuario && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.usuario}
                  </p>
                )}
              </div>

              <div className={`ts-field${errors.correo ? ' has-error' : ''}`}>
                <label htmlFor="reg-correo">Correo electrónico</label>
                <div className="ts-input-icon">
                  <Icon name="envelope" />
                  <input
                    id="reg-correo"
                    type="email"
                    autoComplete="email"
                    placeholder="correo@ejemplo.com"
                    value={form.correo}
                    data-tooltip="Usaremos este correo para contactarte"
                    onChange={update('correo')}
                  />
                </div>
                {errors.correo && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.correo}
                  </p>
                )}
              </div>

              <div className={`ts-field${errors.telefono ? ' has-error' : ''}`}>
                <label htmlFor="reg-telefono">Teléfono</label>
                <div className="ts-input-icon">
                  <Icon name="telephone" />
                  <input
                    id="reg-telefono"
                    type="tel"
                    autoComplete="tel"
                    placeholder="700 000 000"
                    value={form.telefono}
                    data-tooltip="Número de contacto para coordinar entregas"
                    onChange={update('telefono')}
                  />
                </div>
                {errors.telefono && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.telefono}
                  </p>
                )}
              </div>

              <div className="ts-field ts-field-full">
                <label htmlFor="reg-direccion">Dirección de entrega</label>
                <div className="ts-input-icon">
                  <Icon name="geo-alt" />
                  <input
                    id="reg-direccion"
                    type="text"
                    autoComplete="street-address"
                    placeholder="Ciudad, zona y calle"
                    value={form.direccion}
                    data-tooltip="Dirección donde recibirás tus pedidos"
                    onChange={update('direccion')}
                  />
                </div>
              </div>

              <div className={`ts-field${errors.password ? ' has-error' : ''}`}>
                <label htmlFor="reg-password">Contraseña</label>
                <div className="ts-input-icon">
                  <Icon name="lock" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Mínimo 6 caracteres"
                    value={form.password}
                    data-tooltip="La contraseña debe tener al menos 6 caracteres"
                    onChange={update('password')}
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
                {errors.password && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.password}
                  </p>
                )}
              </div>

              <div className={`ts-field${errors.confirm ? ' has-error' : ''}`}>
                <label htmlFor="reg-confirm">Repetir contraseña</label>
                <div className="ts-input-icon">
                  <Icon name="lock" />
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Repite tu contraseña"
                    value={form.confirm}
                    data-tooltip="Escribe otra vez tu contraseña"
                    onChange={update('confirm')}
                  />
                </div>
                {errors.confirm && (
                  <p className="ts-field-error" role="alert">
                    <Icon name="exclamation-circle" /> {errors.confirm}
                  </p>
                )}
              </div>
            </div>

            <label className="ts-check">
              <input
                type="checkbox"
                checked={terms}
                data-tooltip="Debes aceptar los términos para crear tu cuenta"
                onChange={(event) => {
                  setTerms(event.target.checked)
                  setErrors((current) => ({ ...current, terms: '' }))
                }}
              />
              <span>
                Acepto los términos de uso y el tratamiento de mis datos para gestionar mis compras.
              </span>
            </label>
            {errors.terms && (
              <p className="ts-field-error" role="alert">
                <Icon name="exclamation-circle" /> {errors.terms}
              </p>
            )}

            {formError && (
              <div className="ts-alert ts-alert-error" role="alert">
                <Icon name="exclamation-triangle" />
                <span>{formError}</span>
              </div>
            )}

            <button
              className="ts-btn ts-btn-primary ts-btn-block"
              type="submit"
              disabled={loading}
              data-tooltip={loading ? 'Creando tu cuenta' : 'Crear tu cuenta de cliente'}
            >
              <Icon name={loading ? 'hourglass-split' : 'person-plus'} />
              {loading ? 'Creando cuenta…' : 'Crear mi cuenta'}
            </button>
          </form>

          <div className="ts-auth-links">
            <span>
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" data-tooltip="Acceder a tu cuenta existente">
                Iniciar sesión
              </Link>
            </span>
            <Link
              className="ts-auth-back"
              to="/inicio"
              data-tooltip="Volver a la tienda sin crear una cuenta"
            >
              <Icon name="arrow-left" /> Volver a la tienda
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
