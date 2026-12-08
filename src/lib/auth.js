import { ROLES } from '../data/users.js'

const PASSWORD_PREFIX = 'boliviamar::'

export const normalizeText = (value) => String(value ?? '').trim()

export const normalizeUsuario = (value) => normalizeText(value).toLowerCase()

export const normalizeCorreo = (value) => normalizeText(value).toLowerCase()

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeCorreo(value))

export const isValidUsuario = (value) => /^[a-zA-Z0-9._-]{3,24}$/.test(normalizeText(value))

export async function hashPassword(password) {
  const text = `${PASSWORD_PREFIX}${String(password ?? '')}`

  if (globalThis.crypto?.subtle) {
    const data = new TextEncoder().encode(text)
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
  }

  throw new Error(
    'Este navegador no permite validar credenciales de forma segura. Abre el sistema desde localhost o HTTPS.',
  )
}

export const roleInfo = (role) => ROLES[role] || ROLES.cliente

export const roleLabel = (role) => roleInfo(role).label

export const homeForRole = (role) => roleInfo(role).home

export const initials = (name = '') =>
  normalizeText(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'BV'

export const formatDate = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const formatDateTime = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('es-BO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const validateUserData = (data, { requirePassword = false, password = '' } = {}) => {
  const errors = {}
  const nombre = normalizeText(data.nombre)
  const usuario = normalizeText(data.usuario)
  const correo = normalizeCorreo(data.correo)
  const telefono = normalizeText(data.telefono)
  const rol = normalizeText(data.rol)

  if (nombre.length < 3) errors.nombre = 'Ingresa el nombre completo (mínimo 3 caracteres).'
  if (!isValidUsuario(usuario)) {
    errors.usuario = 'El usuario debe tener entre 3 y 24 caracteres, sin espacios.'
  }
  if (!isValidEmail(correo)) errors.correo = 'Ingresa un correo electrónico válido.'
  if (telefono && !/^[0-9+\s()-]{6,20}$/.test(telefono)) {
    errors.telefono = 'Ingresa un teléfono válido.'
  }
  if (!ROLES[rol]) errors.rol = 'Selecciona un rol válido.'
  if (requirePassword && String(password).length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.'
  }
  if (!requirePassword && password && String(password).length < 6) {
    errors.password = 'La nueva contraseña debe tener al menos 6 caracteres.'
  }

  return { errors, values: { nombre, usuario, correo, telefono, rol } }
}
