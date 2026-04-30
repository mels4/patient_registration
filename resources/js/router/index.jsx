import { createBrowserRouter, Navigate } from 'react-router-dom'
import LoginView from '../../views/auth/LoginView'
import DashboardView from '../../views/DashboardView'
import PatientListView from '../../views/patient/PatientListView'
import PatientFormView from '../../views/patient/PatientFromView'
import PatientDetailView from '../../views/patient/PatientDetailView'
import QueueView from '../../views/queue/QueueView'
import ProtectedRoute from '../../js/components/layout/ProtectedRoute'
import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/SideBar'
import { Outlet } from 'react-router-dom'

export const router = createBrowserRouter([
    { path: '/login', element: <LoginView /> },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <div className="min-h-screen bg-gray-50">
                    <Navbar />
                    <div className="flex">
                        <Sidebar />
                        <main className="flex-1 p-6 pb-24 lg:pb-6 overflow-auto">
                            <Outlet />
                        </main>
                    </div>
                </div>
            </ProtectedRoute>
        ),
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: 'dashboard', element: <DashboardView /> },
            { path: 'patients', element: <PatientListView /> },
            { path: 'patients/create', element: <PatientFormView /> },
            { path: 'patients/:id', element: <PatientDetailView /> },
            { path: 'patients/:id/edit', element: <PatientFormView /> },
            { path: 'queues', element: <QueueView /> },
        ],
    },
    { path: '*', element: <Navigate to="/dashboard" replace /> },
])
