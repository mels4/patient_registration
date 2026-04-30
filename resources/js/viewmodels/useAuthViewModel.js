import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../../js/api/auth'

const validateLogin = (data) => {
    const errors = {}
    if (!data.email) errors.email = 'Email wajib diisi'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        errors.email = 'Format email tidak valid'
    if (!data.password) errors.password = 'Password wajib diisi'
    else if (data.password.length < 8)
        errors.password = 'Password minimal 8 karakter'
    return errors
}

export function useAuthViewModel() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
    })

    const login = useCallback(async (credentials) => {
        const validationErrors = validateLogin(credentials)
        if (Object.keys(validationErrors).length) {
            return { success: false, errors: validationErrors }
        }
        setLoading(true)
        try {
            const { data } = await authApi.login(credentials)
            localStorage.setItem('token', data.data.token)
            localStorage.setItem('user', JSON.stringify(data.data.user))
            setUser(data.data.user)
            navigate('/dashboard')
            return { success: true }
        } catch (err) {
            const errors = err.response?.data?.errors || {}
            const message = err.response?.data?.message || 'Login gagal'
            return { success: false, errors, message }
        } finally {
            setLoading(false)
        }
    }, [navigate])

    const logout = useCallback(async () => {
        setLoading(true)
        try { await authApi.logout() } finally {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            setUser(null)
            setLoading(false)
            navigate('/login')
        }
    }, [navigate])

    // Helper role checks
    const isAdmin = user?.role === 'admin'
    const isPetugas = user?.role === 'petugas'
    const isDokter = user?.role === 'dokter'
    const isAdminOrPetugas = isAdmin || isPetugas

    const can = useCallback((action) => {
        const role = user?.role
        const permissions = {
            // Pasien
            'patient.view': ['admin', 'petugas'],
            'patient.create': ['admin', 'petugas'],
            'patient.edit': ['admin', 'petugas'],
            'patient.delete': ['admin'],
            'patient.restore': ['admin'],
            // Antrian
            'queue.view': ['admin', 'petugas', 'dokter'],
            'queue.create': ['admin', 'petugas'],
            'queue.callNext': ['admin', 'petugas', 'dokter'],
            'queue.status': ['admin', 'petugas', 'dokter'],
            // User management
            'user.manage': ['admin'],
        }
        return permissions[action]?.includes(role) ?? false
    }, [user])

    const isAuthenticated = Boolean(localStorage.getItem('token'))

    return {
        user, loading, isAuthenticated,
        isAdmin, isPetugas, isDokter, isAdminOrPetugas,
        can, login, logout,
    }
}
