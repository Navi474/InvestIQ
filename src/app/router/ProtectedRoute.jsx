import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import { setAuthToken } from '../../shared/api'

export function ProtectedRoute() {
  const token = useSelector((state) => state.auth.accessToken)

  useEffect(() => {
    setAuthToken(token)
  }, [token])

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
