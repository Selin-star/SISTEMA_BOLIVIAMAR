import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { homeForRole } from '../lib/auth.js'
import { Icon } from '../components/ui/Icon.jsx'
import { ProductThumb } from '../components/ui/ProductThumb.jsx'
import { RainbowLogo } from '../components/ui/RainbowLogo.jsx'

const perks = [
  { icon: 'shield-check', text: 'Acceso seguro con roles diferenciados.' },
  { icon: 'boxes', text: 'Catálogo, inventario y ventas en un solo lugar.' },
  { icon: 'bag-heart', text: 'Una experiencia de compra pensada para disfrutar.' },
]

export function LoginPage() {
  const { currentUser, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  if (currentUser) {
    return <Navigate to={homeForRole(currentUser.rol)} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!usuario.trim()) nextErrors.usuario = 'Ingresa tu usuario o correo electrónico.'
    if (!password) nextErrors.password = 'Ingresa tu contraseña.'

    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    const result = await login(usuario, password)
    setLoading(false)

    if (!result.ok) {
      setFormError(result.error)
      return
    }

    const destination = location.state?.from || homeForRole(result.user.rol)
    navigate(destination, { replace: true })
  }

  return (
    <div className="ts-auth-page">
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
          <span className="ts-auth-toy ts-auth-toy-gift">🎁</span>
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
          <span className="ts-eyebrow">Bienvenido de vuelta</span>
          <h1>
            La magia de los juguetes empieza con un <em>clic</em>.
          </h1>
          <p>
            Ingresa a tu cuenta para administrar la tienda, registrar ventas o continuar con tu
            próxima compra favorita.
          </p>
          <ul className="ts-auth-perks">
            {perks.map((perk) => (
              <li key={perk.text}>
                <span>
                  <Icon name={perk.icon} />
                </span>
                {perk.text}
              </li>
            ))}
          </ul>
        </div>

        <p className="ts-auth-foot">
          <Icon name="shield-check" /> Acceso exclusivo para administradores, empleados y clientes
          registrados.
        </p>
      </aside>

      <section className="ts-auth-panel">
        <div className="ts-auth-card">
          <div className="ts-auth-card-head">
            <span className="ts-auth-card-logo">
              <RainbowLogo title="Logotipo oficial de BOLIVIAMAR" />
            </span>
            <span className="ts-eyebrow">Tu cuenta BOLIVIAMAR</span>
            <h2>Iniciar sesión</h2>
            <p>Ingresa tus datos para acceder al panel que corresponde a tu rol.</p>
          </div>

          <form className="ts-form" noValidate onSubmit={handleSubmit}>
            <div className={`ts-field${errors.usuario ? ' has-error' : ''}`}>
              <label htmlFor="login-usuario">Usuario o correo electrónico</label>
              <div className="ts-input-icon">
                <Icon name="person" />
                <input
                  id="login-usuario"
                  name="usuario"
                  type="text"
                  autoComplete="username"
                  placeholder="tu.usuario o correo@ejemplo.com"
                  value={usuario}
                  data-tooltip="Escribe tu nombre de usuario o correo electrónico"
                  onChange={(event) => {
                    setUsuario(event.target.value)
                    setErrors((current) => ({ ...current, usuario: '' }))
                    setFormError('')
                  }}
                  aria-invalid={Boolean(errors.usuario)}
                  aria-describedby={errors.usuario ? 'login-usuario-error' : undefined}
                />
              </div>
              {errors.usuario && (
                <p className="ts-field-error" id="login-usuario-error" role="alert">
                  <Icon name="exclamation-circle" /> {errors.usuario}
                </p>
              )}
            </div>

            <div className={`ts-field${errors.password ? ' has-error' : ''}`}>
              <label htmlFor="login-password">Contraseña</label>
              <div className="ts-input-icon">
                <Icon name="lock" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Tu contraseña"
                  value={password}
                  data-tooltip="Escribe tu contraseña de acceso"
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setErrors((current) => ({ ...current, password: '' }))
                    setFormError('')
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                <button
                  className="ts-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  data-tooltip={showPassword ? 'Ocultar la contraseña' : 'Mostrar la contraseña'}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                >
                  <Icon name={showPassword ? 'eye-slash' : 'eye'} />
                </button>
              </div>
              {errors.password && (
                <p className="ts-field-error" id="login-password-error" role="alert">
                  <Icon name="exclamation-circle" /> {errors.password}
                </p>
              )}
            </div>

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
              data-tooltip={loading ? 'Validando tus credenciales' : 'Acceder a tu cuenta'}
            >
              <Icon name={loading ? 'hourglass-split' : 'box-arrow-in-right'} />
              {loading ? 'Validando credenciales…' : 'Iniciar sesión'}
            </button>
          </form>

          <div className="ts-auth-links">
            <span>
              ¿Aún no tienes cuenta?{' '}
              <Link to="/registro" data-tooltip="Crear una cuenta nueva de cliente">
                Crear cuenta de cliente
              </Link>
            </span>
            <Link
              className="ts-auth-back"
              to="/inicio"
              data-tooltip="Volver a la tienda sin iniciar sesión"
            >
              <Icon name="arrow-left" /> Volver a la tienda
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
