import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLES } from '../../data/users.js'
import { useToast } from '../../context/ToastContext.jsx'
import { formatDate, initials, roleInfo } from '../../lib/auth.js'
import { Button } from '../../components/ui/Button.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { ConfirmModal } from '../../components/ui/ConfirmModal.jsx'
import { DataTable } from '../../components/ui/DataTable.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { Kpi } from '../../components/ui/Kpi.jsx'
import { PageHeading } from '../../components/ui/PageHeading.jsx'
import { Pill } from '../../components/ui/Pill.jsx'
import { UserFormModal } from '../../components/admin/UserFormModal.jsx'

const roleTitles = {
  empleado: 'Empleados',
  cliente: 'Clientes',
}

export function UsersPage({ roleFilter = null }) {
  const { users, currentUser, updateUser, deleteUser } = useAuth()
  const { showToast } = useToast()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState(roleFilter || 'all')
  const [status, setStatus] = useState('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [userToDelete, setUserToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setRole(roleFilter || 'all')
  }, [roleFilter])

  const counts = useMemo(
    () => ({
      all: users.length,
      admin: users.filter((user) => user.rol === 'admin').length,
      empleado: users.filter((user) => user.rol === 'empleado').length,
      cliente: users.filter((user) => user.rol === 'cliente').length,
      activo: users.filter((user) => user.estado === 'activo').length,
    }),
    [users],
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return users
      .filter((user) => (role === 'all' ? true : user.rol === role))
      .filter((user) => (status === 'all' ? true : user.estado === status))
      .filter((user) => {
        if (!term) return true
        return [user.nombre, user.usuario, user.correo, user.telefono, user.direccion]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(term))
      })
      .sort((a, b) => Number(a.id) - Number(b.id))
  }, [users, role, status, search])

  const title = roleFilter ? roleTitles[roleFilter] || 'Usuarios' : 'Gestión de usuarios'
  const defaultRole = roleFilter || 'cliente'

  const openCreate = () => {
    setEditingUser(null)
    setFormOpen(true)
  }

  const openEdit = (user) => {
    setEditingUser(user)
    setFormOpen(true)
  }

  const handleDelete = async () => {
    if (!userToDelete) return
    setDeleting(true)
    const result = deleteUser(userToDelete.id)
    setDeleting(false)
    if (!result.ok) {
      showToast(result.error)
      return
    }
    showToast('Usuario eliminado correctamente')
    setUserToDelete(null)
  }

  const toggleStatus = async (user) => {
    const nextStatus = user.estado === 'activo' ? 'inactivo' : 'activo'
    const result = await updateUser(user.id, { ...user, estado: nextStatus })
    if (!result.ok) {
      showToast(result.error)
      return
    }
    showToast(nextStatus === 'activo' ? 'Usuario activado' : 'Usuario desactivado')
  }

  const rows = filtered.map((user) => {
    const info = roleInfo(user.rol)
    return [
      <div className="ts-user-cell" key={`user-${user.id}`}>
        <span className={`ts-avatar ts-avatar-${info.tone}`}>{initials(user.nombre)}</span>
        <div>
          <strong>{user.nombre}</strong>
          <small>@{user.usuario}</small>
          <small>{user.correo}</small>
        </div>
      </div>,
      <Pill key={`role-${user.id}`} tone={info.tone}>
        {info.label}
      </Pill>,
      <div className="ts-contact-cell" key={`contact-${user.id}`}>
        <span>
          <Icon name="telephone" /> {user.telefono || 'Sin teléfono'}
        </span>
        <small>
          <Icon name="geo-alt" /> {user.direccion || 'Sin dirección'}
        </small>
      </div>,
      <Pill key={`status-${user.id}`} tone={user.estado === 'activo' ? 'ok' : 'neutral'}>
        {user.estado === 'activo' ? 'Activo' : 'Inactivo'}
      </Pill>,
      <span key={`date-${user.id}`} className="ts-muted">
        {formatDate(user.creadoEn)}
      </span>,
      <div className="ts-row-actions" key={`actions-${user.id}`}>
        <button
          className="ts-icon-btn ts-icon-btn-soft"
          type="button"
          onClick={() => openEdit(user)}
          data-tooltip={`Editar la cuenta de ${user.nombre}`}
          aria-label={`Editar ${user.nombre}`}
        >
          <Icon name="pencil-square" />
        </button>
        <button
          className="ts-icon-btn ts-icon-btn-soft"
          type="button"
          onClick={() => toggleStatus(user)}
          disabled={user.id === currentUser.id}
          data-tooltip={
            user.id === currentUser.id
              ? 'No puedes cambiar el estado de tu propia cuenta'
              : user.estado === 'activo'
                ? `Desactivar la cuenta de ${user.nombre}`
                : `Activar la cuenta de ${user.nombre}`
          }
          aria-label={user.estado === 'activo' ? 'Desactivar usuario' : 'Activar usuario'}
        >
          <Icon name={user.estado === 'activo' ? 'person-x' : 'person-check'} />
        </button>
        <button
          className="ts-icon-btn ts-icon-btn-danger"
          type="button"
          onClick={() => setUserToDelete(user)}
          disabled={user.id === currentUser.id}
          data-tooltip={
            user.id === currentUser.id
              ? 'No puedes eliminar tu propia cuenta'
              : `Eliminar la cuenta de ${user.nombre}`
          }
          aria-label={`Eliminar ${user.nombre}`}
        >
          <Icon name="trash3" />
        </button>
      </div>,
    ]
  })

  return (
    <div className="ts-page">
      <PageHeading
        eyebrow="Administración"
        title={title}
        subtitle={
          roleFilter === 'empleado'
            ? 'Gestiona al personal que atiende la tienda y registra ventas.'
            : roleFilter === 'cliente'
              ? 'Consulta y administra las cuentas de clientes registrados.'
              : 'Administra los accesos, roles y estados de todas las cuentas del sistema.'
        }
        icon={<Icon name="people" />}
        action={
          <Button
            variant="primary"
            onClick={openCreate}
            data-tooltip="Crear una cuenta de administrador, empleado o cliente"
          >
            <Icon name="person-plus" /> Nuevo usuario
          </Button>
        }
      />

      <div className="ts-kpi-grid ts-kpi-grid-4">
        <Kpi icon={<Icon name="people" />} label="Usuarios totales" value={counts.all} tone="red" />
        <Kpi icon={<Icon name="shield-lock" />} label="Administradores" value={counts.admin} tone="sky" />
        <Kpi icon={<Icon name="person-badge" />} label="Empleados" value={counts.empleado} tone="lemon" />
        <Kpi icon={<Icon name="bag-heart" />} label="Clientes" value={counts.cliente} tone="mint" />
      </div>

      <Card
        title="Listado de usuarios"
        subtitle={`${filtered.length} cuentas encontradas · ${counts.activo} activas`}
        icon={<Icon name="person-lines-fill" />}
      >
        <div className="ts-toolbar">
          <div className="ts-toolbar-search">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Buscar por nombre, usuario, correo o teléfono…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              data-tooltip="Busca por nombre, usuario, correo o teléfono"
              aria-label="Buscar usuarios"
            />
          </div>
          <div className="ts-toolbar-filters">
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              data-tooltip="Filtrar los usuarios por rol"
              aria-label="Filtrar por rol"
            >
              <option value="all">Todos los roles</option>
              {Object.values(ROLES).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              data-tooltip="Filtrar los usuarios por estado"
              aria-label="Filtrar por estado"
            >
              <option value="all">Todos los estados</option>
              <option value="activo">Activos</option>
              <option value="inactivo">Inactivos</option>
            </select>
          </div>
        </div>

        <div className="ts-role-tabs">
          {[
            { id: 'all', label: 'Todos', count: counts.all },
            { id: 'admin', label: 'Administradores', count: counts.admin },
            { id: 'empleado', label: 'Empleados', count: counts.empleado },
            { id: 'cliente', label: 'Clientes', count: counts.cliente },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={role === tab.id ? 'active' : undefined}
              data-tooltip={`Mostrar ${tab.label.toLowerCase()} (${tab.count})`}
              onClick={() => setRole(tab.id)}
            >
              {tab.label} <span>{tab.count}</span>
            </button>
          ))}
        </div>

        <DataTable
          headers={['Usuario', 'Rol', 'Contacto', 'Estado', 'Registro', 'Acciones']}
          rows={rows}
          emptyMessage="No se encontraron usuarios con esos filtros."
        />

        <p className="ts-table-note">
          <Icon name="shield-check" /> Los permisos se aplican en las rutas y en las operaciones del
          sistema, no solo en la interfaz.
        </p>
      </Card>

      {formOpen && (
        <UserFormModal
          user={editingUser}
          defaultRole={defaultRole}
          onClose={() => setFormOpen(false)}
          onSaved={() => setFormOpen(false)}
        />
      )}

      {userToDelete && (
        <ConfirmModal
          title="Eliminar usuario"
          message={`¿Seguro que deseas eliminar la cuenta de ${userToDelete.nombre}? Esta acción no se puede deshacer. Las ventas históricas conservarán el nombre del cliente y vendedor.`}
          confirmLabel="Eliminar usuario"
          onClose={() => setUserToDelete(null)}
          onConfirm={handleDelete}
          loading={deleting}
        />
      )}
    </div>
  )
}
