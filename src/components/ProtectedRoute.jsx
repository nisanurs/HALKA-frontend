import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <span className="text-plum/60 font-body text-sm tracking-wide">yükleniyor…</span>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/giris" state={{ from: location }} replace />
  }

  return children
}
