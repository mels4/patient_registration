import { useState } from 'react'
import { useAuthViewModel } from '../../js/viewmodels/useAuthViewModel'
import Input from '../../js/components/ui/Input'
import Alert from '../../js/components/ui/Alert'
import { Hospital } from 'iconsax-reactjs'

export default function LoginView() {
    const { login, loading } = useAuthViewModel()
    const [form, setForm] = useState({ email: '', password: '' })
    const [fieldErrors, setFieldErrors] = useState({})
    const [globalError, setGlobalError] = useState('')

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
        if (fieldErrors[e.target.name]) {
            setFieldErrors(prev => ({ ...prev, [e.target.name]: '' }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setGlobalError('')
        const result = await login(form)
        if (!result.success) {
            setFieldErrors(result.errors || {})
            if (result.message) setGlobalError(result.message)
        }
    }

    return (
        <div className="min-h-screen from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
                <div className="text-center mb-8 flex flex-col justify-center items-center">
                    <Hospital size="100px" className='' />
                    <h1 className="text-2xl font-bold text-gray-800">Sistem Pendaftaran Pasien</h1>
                    <p className="text-gray-500 text-sm mt-1">Masuk untuk melanjutkan</p>
                </div>

                {globalError && (
                    <div className="mb-4">
                        <Alert type="error" message={globalError} onClose={() => setGlobalError('')} />
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={fieldErrors.email}
                        placeholder="emial@klinik.id"
                        required
                    />
                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        error={fieldErrors.password}
                        placeholder="••••••••"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg
                                   transition disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                    >
                        {loading ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    )
}
