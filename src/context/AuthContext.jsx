import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createSeedUsers,
  SESSION_STORAGE_KEY,
  USER_STORAGE_KEY,
} from '../data/users.js'
import {
  hashPassword,
  normalizeCorreo,
  normalizeText,
  normalizeUsuario,
  validateUserData,
} from '../lib/auth.js'

const AuthContext = createContext(null)

const loadUsers = () => {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    // Si el almacenamiento está corrupto se recupera con las cuentas iniciales.
  }
  return createSeedUsers()
}

const loadSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const persistUsers = (users) => {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users))
  } catch {
    // El aviso de almacenamiento se muestra desde el contexto de inventario.
  }
}

const persistSession = (session) => {
  try {
    if (session) localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch {
    // La sesión se mantiene en memoria aunque el navegador bloquee el almacenamiento.
  }
}

const nextId = (collection) => Math.max(0, ...collection.map((item) => Number(item.id) || 0)) + 1

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers)
  const [session, setSession] = useState(loadSession)

  const currentUser = useMemo(
    () => users.find((user) => user.id === session?.userId && user.estado === 'activo') || null,
    [users, session],
  )

  useEffect(() => {
    persistUsers(users)
  }, [users])

  useEffect(() => {
    persistSession(session)
  }, [session])

  useEffect(() => {
    if (session && !users.some((user) => user.id === session.userId)) {
      setSession(null)
    }
  }, [session, users])

  const login = useCallback(
    async (identifier, password) => {
      const value = normalizeText(identifier)
      if (!value || !password) {
        return { ok: false, error: 'Completa tu usuario y contraseña para continuar.' }
      }

      const user = users.find(
        (item) =>
          normalizeUsuario(item.usuario) === normalizeUsuario(value) ||
          normalizeCorreo(item.correo) === normalizeCorreo(value),
      )

      if (!user) {
        return { ok: false, error: 'El usuario o la contraseña no son correctos.' }
      }

      if (user.estado !== 'activo') {
        return {
          ok: false,
          error: 'Tu cuenta está inactiva. Comunicate con el administrador del sistema.',
        }
      }

      try {
        const passwordHash = await hashPassword(password)
        if (passwordHash !== user.passwordHash) {
          return { ok: false, error: 'El usuario o la contraseña no son correctos.' }
        }
      } catch (error) {
        return { ok: false, error: error.message }
      }

      const updatedUser = { ...user, ultimoAcceso: new Date().toISOString() }
      setUsers((previous) =>
        previous.map((item) => (item.id === user.id ? updatedUser : item)),
      )
      setSession({ userId: user.id, startedAt: new Date().toISOString() })
      return { ok: true, user: updatedUser }
    },
    [users],
  )

  const logout = useCallback(() => {
    setSession(null)
  }, [])

  const registerClient = useCallback(
    async (data, password) => {
      const { errors, values } = validateUserData(
        { ...data, rol: 'cliente' },
        { requirePassword: true, password },
      )
      if (Object.keys(errors).length) return { ok: false, errors, error: 'Revisa los datos.' }

      if (users.some((user) => normalizeUsuario(user.usuario) === normalizeUsuario(values.usuario))) {
        return { ok: false, errors: { usuario: 'Ese usuario ya está registrado.' } }
      }
      if (users.some((user) => normalizeCorreo(user.correo) === normalizeCorreo(values.correo))) {
        return { ok: false, errors: { correo: 'Ese correo ya está registrado.' } }
      }

      let passwordHash
      try {
        passwordHash = await hashPassword(password)
      } catch (error) {
        return { ok: false, error: error.message }
      }

      const user = {
        id: nextId(users),
        nombre: values.nombre,
        usuario: values.usuario,
        correo: values.correo,
        telefono: values.telefono,
        direccion: normalizeText(data.direccion),
        rol: 'cliente',
        estado: 'activo',
        passwordHash,
        creadoEn: new Date().toISOString().slice(0, 10),
        ultimoAcceso: new Date().toISOString(),
      }

      setUsers((previous) => [...previous, user])
      setSession({ userId: user.id, startedAt: new Date().toISOString() })
      return { ok: true, user }
    },
    [users],
  )

  const createUser = useCallback(
    async (data, password) => {
      if (currentUser?.rol !== 'admin') {
        return { ok: false, error: 'No tienes permisos para crear usuarios.' }
      }

      const { errors, values } = validateUserData(data, { requirePassword: true, password })
      if (Object.keys(errors).length) return { ok: false, errors, error: 'Revisa los datos.' }

      if (users.some((user) => normalizeUsuario(user.usuario) === normalizeUsuario(values.usuario))) {
        return { ok: false, errors: { usuario: 'Ese usuario ya está registrado.' } }
      }
      if (users.some((user) => normalizeCorreo(user.correo) === normalizeCorreo(values.correo))) {
        return { ok: false, errors: { correo: 'Ese correo ya está registrado.' } }
      }

      let passwordHash
      try {
        passwordHash = await hashPassword(password)
      } catch (error) {
        return { ok: false, error: error.message }
      }

      const user = {
        id: nextId(users),
        nombre: values.nombre,
        usuario: values.usuario,
        correo: values.correo,
        telefono: values.telefono,
        direccion: normalizeText(data.direccion),
        rol: values.rol,
        estado: data.estado === 'inactivo' ? 'inactivo' : 'activo',
        passwordHash,
        creadoEn: new Date().toISOString().slice(0, 10),
        ultimoAcceso: null,
      }

      setUsers((previous) => [...previous, user])
      return { ok: true, user }
    },
    [currentUser, users],
  )

  const updateUser = useCallback(
    async (id, data, password = '') => {
      const target = users.find((user) => user.id === id)
      if (!target) return { ok: false, error: 'El usuario no existe.' }

      const isSelf = currentUser?.id === id
      if (currentUser?.rol !== 'admin' && !isSelf) {
        return { ok: false, error: 'No tienes permisos para modificar este usuario.' }
      }

      const isAdmin = currentUser?.rol === 'admin'
      const requestedRole = isAdmin ? data.rol : target.rol
      const requestedStatus = isAdmin ? data.estado : target.estado

      const { errors, values } = validateUserData(
        { ...data, rol: requestedRole },
        { requirePassword: false, password },
      )
      if (Object.keys(errors).length) return { ok: false, errors, error: 'Revisa los datos.' }

      if (
        users.some(
          (user) =>
            user.id !== id && normalizeUsuario(user.usuario) === normalizeUsuario(values.usuario),
        )
      ) {
        return { ok: false, errors: { usuario: 'Ese usuario ya está registrado.' } }
      }
      if (
        users.some(
          (user) =>
            user.id !== id && normalizeCorreo(user.correo) === normalizeCorreo(values.correo),
        )
      ) {
        return { ok: false, errors: { correo: 'Ese correo ya está registrado.' } }
      }

      const activeAdmins = users.filter(
        (user) => user.rol === 'admin' && user.estado === 'activo',
      )
      const targetIsActiveAdmin = target.rol === 'admin' && target.estado === 'activo'
      const losesAdminAccess =
        targetIsActiveAdmin && (requestedRole !== 'admin' || requestedStatus !== 'activo')
      if (losesAdminAccess && activeAdmins.length <= 1) {
        return {
          ok: false,
          error: 'Debe existir al menos un administrador activo en el sistema.',
        }
      }

      let passwordHash = target.passwordHash
      if (password) {
        try {
          passwordHash = await hashPassword(password)
        } catch (error) {
          return { ok: false, error: error.message }
        }
      }

      const updated = {
        ...target,
        nombre: values.nombre,
        usuario: values.usuario,
        correo: values.correo,
        telefono: values.telefono,
        direccion: normalizeText(data.direccion ?? target.direccion),
        rol: requestedRole,
        estado: requestedStatus === 'inactivo' ? 'inactivo' : 'activo',
        passwordHash,
      }

      setUsers((previous) => previous.map((user) => (user.id === id ? updated : user)))
      return { ok: true, user: updated }
    },
    [currentUser, users],
  )

  const updateProfile = useCallback(
    async (id, data) => {
      const target = users.find((user) => user.id === id)
      if (!target) return { ok: false, error: 'El usuario no existe.' }
      if (currentUser?.id !== id && currentUser?.rol !== 'admin') {
        return { ok: false, error: 'No tienes permisos para modificar este perfil.' }
      }

      const { errors, values } = validateUserData(
        {
          nombre: data.nombre,
          usuario: target.usuario,
          correo: data.correo,
          telefono: data.telefono,
          rol: target.rol,
        },
        { requirePassword: false },
      )
      if (Object.keys(errors).length) return { ok: false, errors, error: 'Revisa los datos.' }

      if (
        users.some(
          (user) =>
            user.id !== id && normalizeCorreo(user.correo) === normalizeCorreo(values.correo),
        )
      ) {
        return { ok: false, errors: { correo: 'Ese correo ya está registrado.' } }
      }

      const updated = {
        ...target,
        nombre: values.nombre,
        correo: values.correo,
        telefono: values.telefono,
        direccion: normalizeText(data.direccion ?? target.direccion),
      }

      setUsers((previous) => previous.map((user) => (user.id === id ? updated : user)))
      return { ok: true, user: updated }
    },
    [currentUser, users],
  )

  const changePassword = useCallback(
    async (id, currentPassword, newPassword) => {
      const target = users.find((user) => user.id === id)
      if (!target) return { ok: false, error: 'El usuario no existe.' }

      const isSelf = currentUser?.id === id
      if (!isSelf && currentUser?.rol !== 'admin') {
        return { ok: false, error: 'No tienes permisos para cambiar esta contraseña.' }
      }

      if (String(newPassword ?? '').length < 6) {
        return { ok: false, error: 'La nueva contraseña debe tener al menos 6 caracteres.' }
      }

      if (isSelf) {
        try {
          const currentHash = await hashPassword(currentPassword)
          if (currentHash !== target.passwordHash) {
            return { ok: false, error: 'La contraseña actual no es correcta.' }
          }
        } catch (error) {
          return { ok: false, error: error.message }
        }
      }

      let passwordHash
      try {
        passwordHash = await hashPassword(newPassword)
      } catch (error) {
        return { ok: false, error: error.message }
      }

      setUsers((previous) =>
        previous.map((user) => (user.id === id ? { ...user, passwordHash } : user)),
      )
      return { ok: true }
    },
    [currentUser, users],
  )

  const deleteUser = useCallback(
    (id) => {
      if (currentUser?.rol !== 'admin') {
        return { ok: false, error: 'No tienes permisos para eliminar usuarios.' }
      }
      if (currentUser.id === id) {
        return { ok: false, error: 'No puedes eliminar tu propia cuenta mientras la usas.' }
      }

      const target = users.find((user) => user.id === id)
      if (!target) return { ok: false, error: 'El usuario no existe.' }

      const activeAdmins = users.filter(
        (user) => user.rol === 'admin' && user.estado === 'activo',
      )
      if (target.rol === 'admin' && target.estado === 'activo' && activeAdmins.length <= 1) {
        return { ok: false, error: 'Debe existir al menos un administrador activo en el sistema.' }
      }

      setUsers((previous) => previous.filter((user) => user.id !== id))
      return { ok: true }
    },
    [currentUser, users],
  )

  const value = useMemo(
    () => ({
      users,
      currentUser,
      session,
      isAdmin: currentUser?.rol === 'admin',
      isEmployee: currentUser?.rol === 'empleado',
      isClient: currentUser?.rol === 'cliente',
      login,
      logout,
      registerClient,
      createUser,
      updateUser,
      updateProfile,
      changePassword,
      deleteUser,
    }),
    [
      users,
      currentUser,
      session,
      login,
      logout,
      registerClient,
      createUser,
      updateUser,
      updateProfile,
      changePassword,
      deleteUser,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return context
}
