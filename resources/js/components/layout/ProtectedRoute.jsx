import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, roles = [] }) {
    const token = localStorage.getItem('token')
    if (!token) return <Navigate to="/login" replace />

    if (roles.length > 0) {
        try {
            const user = JSON.parse(localStorage.getItem('user'))
            if (!roles.includes(user?.role)) {
                return <Navigate to="/403" replace />
            }
        } catch {
            return <Navigate to="/login" replace />
        }
    }

    return children
}
