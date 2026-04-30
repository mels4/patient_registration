import { useEffect } from 'react'
import { useQueueViewModel, POLYCLINICS } from '../js/viewmodels/useQueueViewModel'
import { Link } from 'react-router-dom'
import { ArrangeVertical, User } from 'iconsax-reactjs'

export default function DashboardView() {
    const { stats, fetchStats, selectedPolyclinic, setSelectedPolyclinic } = useQueueViewModel()

    useEffect(() => { fetchStats() }, [selectedPolyclinic])

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">Dashboard</h2>

            <div className="flex flex-col lg:flex-row gap-5">
                <Link to="/patients/create"
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 flex items-center gap-4 transition">
                    <span className="text-4xl"><User /></span>
                    <div>
                        <div className="font-bold text-lg">Tambah Pasien</div>
                        <div className="text-blue-100 text-sm">Daftar</div>
                    </div>
                </Link>
                <Link to="/queues"
                    className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 flex items-center gap-4 transition">
                    <span className="text-4xl"><ArrangeVertical /></span>
                    <div>
                        <div className="font-bold text-lg">Kelola Antrian</div>
                        <div className="text-green-100 text-sm">Lihat & atur antrian hari ini</div>
                    </div>
                </Link>
            </div>

            <div className='flex lg:flex-col gap-6 lg:gap-2'>
                <div className="items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-700 mb-4 lg:mb-0">Statistik Antrian per harii</h3>
                    <div className="flex flex-col lg:flex-row gap-2">
                        {POLYCLINICS.map(p => (
                            <button key={p.value} onClick={() => setSelectedPolyclinic(p.value)}
                                className={`px-3 py-1 rounded-sm lg:rounded-full text-xs font-medium transition
                                    ${selectedPolyclinic === p.value ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>
                {stats && (
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {[
                            { label: 'Total Antrian', value: stats.total, bg: 'bg-white' },
                            { label: 'Menunggu', value: stats.waiting, bg: 'bg-yellow-50' },
                            { label: 'Dipanggil', value: stats.in_progress, bg: 'bg-blue-50' },
                            { label: 'Selesai', value: stats.done, bg: 'bg-green-50' },
                            { label: 'Nomor Saat Ini', value: stats.current ? String(stats.current.queue_number).padStart(3, '0') : '-', bg: 'bg-wmber' },
                        ].map(s => (
                            <div key={s.label} className={`${s.bg} border border-gray-100 rounded-xl p-4 text-center shadow-sm`}>
                                <div className="text-3xl font-bold text-gray-800">{s.value}</div>
                                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
