import { ArrangeHorizontalSquare, Dash, Home, People } from 'iconsax-reactjs'
import { NavLink } from 'react-router-dom'

const navItems = [
    { to: '/dashboard', icon: <Home />, label: 'Dashboard' },
    { to: '/queues', icon: <ArrangeHorizontalSquare />, label: 'Antrian' },
    { to: '/patients', icon: <People />, label: 'Pasien' },
]

export default function Sidebar() {
    return (
        <aside className="fixed bottom-0 left-0 right-0 z-50 lg:-z-50 bg-white border-t border-gray-200 lg:static lg:min-h-screen lg:w-56 lg:border-t-0 lg:border-r lg:border-gray-200">
            <nav className=" flex flex-row justify-around items-center px-2 py-2 lg:flex-col lg:justify-start lg:items-stretch lg:space-y-1 lg:px-3 lg:py-6">
                {navItems.map(item => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition
                    lg:flex-row lg:gap-3 lg:px-4 lg:py-2.5
                    text-xs lg:text-sm font-medium
                    ${isActive
                                ? 'text-blue-700 lg:bg-blue-50'
                                : 'text-gray-500 hover:text-gray-800 lg:hover:bg-gray-50'
                            }`
                        }
                    >
                        <span className="text-xl lg:text-base">{item.icon}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}
