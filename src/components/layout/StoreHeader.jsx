import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { navByRole } from '../../data/menus.js'
import { homeForRole, initials, roleInfo } from '../../lib/auth.js'
import { Icon } from '../ui/Icon.jsx'
import { AcademicPreview, academicPreviews } from './AcademicPreview.jsx'
import { RainbowLogo } from '../ui/RainbowLogo.jsx'

const isPathActive = (pathname, item) => {
  if (item.children) return item.children.some((child) => pathname.startsWith(child.to))
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

export function StoreHeader() {
  const { currentUser, logout } = useAuth()
  const { count } = useCart()
  const { isLight, toggleTheme } = useTheme()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const headerRef = useRef(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const [userOpen, setUserOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [preview,setPreview] = useState(null)
  const hoverTimer = useRef(null)
  const lastHover = useRef(null)
  const cancelHover = () => clearTimeout(hoverTimer.current)
  const closePreview = () => { cancelHover(); setPreview(null) }
  useEffect(()=>()=>clearTimeout(hoverTimer.current),[])
  useEffect(()=>{cancelHover();setPreview(null)},[location.pathname])

  const role = currentUser?.rol || 'guest'
  const navItems = navByRole[role] || navByRole.guest
  const roleMeta = currentUser ? roleInfo(currentUser.rol) : null

  useEffect(() => {
    setMobileOpen(false)
    setOpenGroup(null)
    setUserOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpenGroup(null)
        setUserOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenGroup(null)
        setUserOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleLogout = () => {
    logout()
    showToast('Sesión cerrada correctamente')
    navigate('/inicio')
  }

  const handleSearch = (event) => {
    event.preventDefault()
    const term = search.trim()
    navigate(term ? `/catalogo?q=${encodeURIComponent(term)}` : '/catalogo')
    setMobileOpen(false)
  }

  const brandTo = currentUser ? homeForRole(currentUser.rol) : '/inicio'

  const renderNavItem = (item) => {
    if (item.children) {
      const active = isPathActive(location.pathname, item)
      const open = openGroup === item.label
      return (
        <div className={`ts-nav-dropdown${open ? ' open' : ''}`} key={item.label}>
          <button
            className={`ts-nav-link ts-nav-toggle${active ? ' active' : ''}`}
            type="button"
            aria-expanded={open}
            aria-haspopup="true"
            data-tooltip={item.tooltip || `Abrir las opciones de ${item.label}`}
            onClick={() => setOpenGroup(open ? null : item.label)}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
            <Icon name="chevron-down" className="ts-nav-chevron" />
          </button>
          <div className="ts-nav-menu" role="menu">
            {item.children.map((child) => (
              <NavLink
                key={child.to}
                to={child.to}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                data-tooltip={child.tooltip}
                onClick={() => {
                  setOpenGroup(null)
                  setMobileOpen(false)
                }}
              >
                <Icon name={child.icon} />
                {child.label}
              </NavLink>
            ))}
          </div>
        </div>
      )
    }

    if (academicPreviews[item.to]) return (
      <NavLink key={item.to} to={item.to} className={({isActive})=>`ts-nav-link${isActive?' active':''}`}
        onPointerEnter={e=>{if(e.pointerType!=='mouse')return;const point=`${item.to}:${e.clientX}:${e.clientY}`;if(lastHover.current===point)return;lastHover.current=point;cancelHover();setPreview(item.to)}}
        onPointerLeave={e=>{cancelHover();if(e.relatedTarget&&!e.relatedTarget.closest?.('.academic-hover-modal'))lastHover.current=null}}
        onClick={e=>{cancelHover();if(window.matchMedia('(hover: none)').matches&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setPreview(item.to)}else setMobileOpen(false)}}
      ><Icon name={item.icon}/><span>{item.label}</span></NavLink>
    )
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === '/inicio' || item.to === '/admin' || item.to === '/empleado'}
        className={({ isActive }) => `ts-nav-link${isActive ? ' active' : ''}`}
        data-tooltip={item.tooltip}
        onClick={() => setMobileOpen(false)}
      >
        <Icon name={item.icon} />
        <span>{item.label}</span>
      </NavLink>
    )
  }

  return (
    <header className={`ts-header${role === 'guest' ? ' ts-header-academic' : ''}`} ref={headerRef}>
      {preview&&<AcademicPreview key={preview} path={preview} onClose={closePreview}/>}
      <div className="ts-header-accent" aria-hidden="true" />
      <div className="ts-header-inner">
        <Link
          className="ts-brand"
          to={brandTo}
          aria-label="BOLIVIAMAR Juguetería"
          data-tooltip={currentUser ? 'Ir al panel principal de tu cuenta' : 'Volver a la página principal'}
        >
          <span className="ts-brand-badge">
            <RainbowLogo title="Logotipo oficial de BOLIVIAMAR" />
          </span>
          <span className="ts-brand-text">
            <strong>BOLIVIAMAR</strong>
            <small>Juguetería &amp; regalos</small>
          </span>
        </Link>

        <nav className={`ts-nav${mobileOpen ? ' open' : ''}`} aria-label="Navegación principal">
          {navItems.map(renderNavItem)}

          <div className="ts-mobile-extra">
            {currentUser ? (
              <>
                <Link
                  to="/perfil"
                  data-tooltip="Ver y editar los datos de tu cuenta"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon name="person-circle" /> Mi perfil
                </Link>
                <button
                  type="button"
                  data-tooltip="Salir de tu cuenta de forma segura"
                  onClick={handleLogout}
                >
                  <Icon name="box-arrow-right" /> Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  data-tooltip="Acceder a tu cuenta"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon name="box-arrow-in-right" /> Iniciar sesión
                </Link>
                <Link
                  to="/registro"
                  data-tooltip="Crear una cuenta nueva de cliente"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon name="person-plus" /> Crear cuenta
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="ts-header-actions">
          <form className="ts-header-search" onSubmit={handleSearch} role="search">
            <button
              className="ts-header-search-submit"
              type="submit"
              data-tooltip="Buscar un juguete por nombre, código o marca"
              aria-label="Buscar un juguete"
            >
              <Icon name="search" />
            </button>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar juguetes…"
              aria-label="Buscar juguetes"
              data-tooltip="Escribe el nombre, código o marca del juguete"
            />
          </form>

          <button
            className="ts-icon-btn ts-theme-toggle"
            type="button"
            onClick={toggleTheme}
            data-tooltip={isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            title={isLight ? 'Activar modo oscuro' : 'Activar modo claro'}
            aria-label={isLight ? 'Activar modo oscuro' : 'Activar modo claro'}
          >
            <Icon name={isLight ? 'moon-stars' : 'sun'} />
          </button>

          {currentUser?.rol === 'cliente' && (
            <Link
              className="ts-cart-button"
              to="/carrito"
              data-tooltip={`Consultar los productos seleccionados (${count} en el carrito)`}
              aria-label={`Carrito con ${count} artículos`}
            >
              <Icon name="cart3" />
              {count > 0 && <span>{count > 99 ? '99+' : count}</span>}
            </Link>
          )}

          {currentUser ? (
            <div className={`ts-user-menu${userOpen ? ' open' : ''}`}>
              <button
                className="ts-user-button"
                type="button"
                onClick={() => setUserOpen((open) => !open)}
                aria-expanded={userOpen}
                aria-haspopup="true"
                data-tooltip="Abrir el menú de tu cuenta"
              >
                <span className={`ts-avatar ts-avatar-${roleMeta?.tone || 'red'}`}>
                  {initials(currentUser.nombre)}
                </span>
                <span className="ts-user-copy">
                  <strong>{currentUser.nombre.split(' ')[0]}</strong>
                  <small>{roleMeta?.label}</small>
                </span>
                <Icon name="chevron-down" />
              </button>
              <div className="ts-user-dropdown" role="menu">
                <div className="ts-user-dropdown-head">
                  <span className={`ts-avatar ts-avatar-${roleMeta?.tone || 'red'}`}>
                    {initials(currentUser.nombre)}
                  </span>
                  <div>
                    <strong>{currentUser.nombre}</strong>
                    <small>{currentUser.correo}</small>
                  </div>
                </div>
                <Link
                  to={homeForRole(currentUser.rol)}
                  data-tooltip="Ir al panel principal de tu rol"
                  onClick={() => setUserOpen(false)}
                >
                  <Icon name="speedometer2" /> Ir a mi panel
                </Link>
                <Link
                  to="/perfil"
                  data-tooltip="Ver y editar tus datos personales"
                  onClick={() => setUserOpen(false)}
                >
                  <Icon name="person-circle" /> Mi perfil
                </Link>
                {currentUser.rol === 'cliente' && (
                  <>
                    <Link
                      to="/mis-compras"
                      data-tooltip="Consultar el historial de tus pedidos"
                      onClick={() => setUserOpen(false)}
                    >
                      <Icon name="receipt" /> Mis compras
                    </Link>
                    <Link
                      to="/carrito"
                      data-tooltip="Consultar los productos de tu carrito"
                      onClick={() => setUserOpen(false)}
                    >
                      <Icon name="cart3" /> Mi carrito
                    </Link>
                  </>
                )}
                {currentUser.rol === 'admin' && (
                  <Link
                    to="/admin/usuarios"
                    data-tooltip="Administrar las cuentas del sistema"
                    onClick={() => setUserOpen(false)}
                  >
                    <Icon name="people" /> Gestionar usuarios
                  </Link>
                )}
                <button
                  type="button"
                  data-tooltip="Salir de tu cuenta de forma segura"
                  onClick={handleLogout}
                >
                  <Icon name="box-arrow-right" /> Cerrar sesión
                </button>
              </div>
            </div>
          ) : (
            <div className="ts-guest-actions">
              <Link
                className="ts-btn ts-btn-ghost ts-btn-sm"
                to="/login"
                data-tooltip="Acceder a tu cuenta"
              >
                <Icon name="box-arrow-in-right" /> Ingresar
              </Link>
              <Link
                className="ts-btn ts-btn-primary ts-btn-sm"
                to="/registro"
                data-tooltip="Crear una cuenta nueva de cliente"
              >
                <Icon name="person-plus" /> Crear cuenta
              </Link>
            </div>
          )}

          <button
            className="ts-burger"
            type="button"
            data-tooltip={mobileOpen ? 'Cerrar el menú de navegación' : 'Abrir el menú de navegación'}
            aria-label="Abrir o cerrar menú"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <Icon name={mobileOpen ? 'x-lg' : 'list'} />
          </button>
        </div>
      </div>
    </header>
  )
}
