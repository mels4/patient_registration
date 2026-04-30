import { Hospital, Profile, ProfileCircle } from 'iconsax-reactjs'
import { useAuthViewModel } from '../../viewmodels/useAuthViewModel'
import { Link } from 'react-router-dom'

export default function Navbar() {
    const { user, logout, loading } = useAuthViewModel()

    return (
        <nav className="bg-white border-b sticky top-0 w-full border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Hospital />
                <span className="font-bold text-gray-800 text-lg">Klinik</span>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                    <ProfileCircle />
                    {user?.name}</span>
                <button
                    onClick={logout}
                    disabled={loading}
                    className="text-sm text-red-500 hover:text-red-700 font-medium disabled:opacity-60 cursor-auto"
                >
                    Keluar
                </button>
            </div>
        </nav>
    )
}
