import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function RoleRoute({ allowedRoles }) {
  const location = useLocation()
  const { isAuthenticated, isBooting, user } = useAuth()

  if (isBooting) {
    return <p className="panel">Verification des droits...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/forbidden" replace />
  }

  return <Outlet />
}

export default RoleRoute
