import { Navigate } from 'react-router-dom'
import { auth } from '../utils/auth'

export default function AdminGuard({ children }) {
  if (!auth.isLoggedIn()) return <Navigate to="/admin/login" replace />
  return children
}
