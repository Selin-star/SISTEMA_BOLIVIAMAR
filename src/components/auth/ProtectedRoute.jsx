import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { homeForRole } from '../../lib/auth.js'
import { PageLoader } from '../ui/PageLoader.jsx'

export function ProtectedRoute({ roles, children }) {
  const { currentUser } = useAuth()
  const location = useLocation()

  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }

  if (roles && !roles.includes(currentUser.rol)) {
    return <Navigate to={homeForRole(currentUser.rol)} replace />
  }

  return children
}

export function RoleGate({ roles, children, fallback = null }) {
  const { currentUser } = useAuth()
  if (!currentUser || !roles.includes(currentUser.rol)) return fallback
  return children
}

export function AuthLoading({ children }) {
  const { currentUser } = useAuth()
  if (!currentUser) return <PageLoader />
  return children
}
