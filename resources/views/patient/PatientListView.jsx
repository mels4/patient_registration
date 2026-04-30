import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePatientViewModel } from '../../js/viewmodels/usePatientViewModel'
import Alert from '../../js/components/ui/Alert'

export default function PatientListView() {
    const navigate = useNavigate()
    const { patients, loading, meta, fetchPatients, deletePatient, restorePatient } = usePatientViewModel()
    const [search, setSearch] = useState('')
    const [alert, setAlert] = useState(null)
    const [page, setPage] = useState(1)
    const [withTrashed, setWithTrashed] = useState(false)

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchPatients({ search, page, with_trashed: withTrashed ? 1 : 0 })
        }, 400)
        return () => clearTimeout(timeout)
    }, [search, page, withTrashed])

    const showAlert = (type, message) => {
        setAlert({ type, message })
        setTimeout(() => setAlert(null), 4000)
    }

    const handleDelete = async (id, name) => {
        if (!confirm(`Hapus pasien "${name}"?`)) return
        const result = await deletePatient(id)
        if (result.success) showAlert('success', result.message)
        else showAlert('error', 'Gagal menghapus pasien')
        fetchPatients({ search, page, with_trashed: withTrashed ? 1 : 0 })
    }

    const handleRestore = async (id, name) => {
        const result = await restorePatient(id)
        if (result.success) {
            showAlert('success', result.message)
            fetchPatients({ search, page, with_trashed: withTrashed ? 1 : 0 })
        }
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Data Pasien</h2>
                <Link
                    to="/patients/create"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
                >
                    + Tambah Pasien
                </Link>
            </div>

            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

            {/* Filter */}
            <div className="flex gap-3 flex-wrap">
                <input
                    type="text"
                    placeholder="Cari nama / NIK / telepon..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1) }}
                    className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 w-72"
                />
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={withTrashed}
                        onChange={e => { setWithTrashed(e.target.checked); setPage(1) }}
                        className="rounded"
                    />
                    Tampilkan yang dihapus
                </label>
            </div>


            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600 text-left">
                        <tr>
                            <th className="py-3 px-4 font-medium">Nama</th>
                            <th className="py-3 px-4 font-medium">NIK</th>
                            <th className="py-3 px-4 font-medium">Gender</th>
                            <th className="py-3 px-4 font-medium">Telepon</th>
                            <th className="py-3 px-4 font-medium">Gol. Darah</th>
                            <th className="py-3 px-4 font-medium">Status</th>
                            <th className="py-3 px-4 font-medium">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan={7} className="py-10 text-center text-gray-400">Memuat data...</td></tr>
                        ) : patients.length === 0 ? (
                            <tr><td colSpan={7} className="py-10 text-center text-gray-400">Tidak ada data pasien</td></tr>
                        ) : patients.map(patient => (
                            <tr key={patient.id} className={`hover:bg-gray-50 ${patient.deleted_at ? 'opacity-60 bg-red-50' : ''}`}>
                                <td className="py-3 px-4">
                                    <div className="font-medium text-gray-800">{patient.name}</div>
                                    <div className="text-gray-400 text-xs">{patient.created_at}</div>
                                </td>
                                <td className="py-3 px-4 text-gray-600 font-mono">{patient.nik}</td>
                                <td className="py-3 px-4 text-gray-600">{patient.gender}</td>
                                <td className="py-3 px-4 text-gray-600">{patient.phone_number}</td>
                                <td className="py-3 px-4 text-center">
                                    {patient.blood_type
                                        ? <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold">{patient.blood_type}</span>
                                        : <span className="text-gray-300">-</span>
                                    }
                                </td>
                                <td className="py-3 px-4">
                                    {patient.deleted_at
                                        ? <span className="text-xs text-red-500 font-medium">Dihapus</span>
                                        : <span className="text-xs text-green-500 font-medium">Aktif</span>
                                    }
                                </td>
                                <td className="py-3 px-4">
                                    <div className="flex gap-2">
                                        {patient.deleted_at ? (
                                            <button
                                                onClick={() => handleRestore(patient.id, patient.name)}
                                                className="text-blue-500 hover:underline text-xs font-medium"
                                            >
                                                Pulihkan
                                            </button>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => navigate(`/patients/${patient.id}`)}
                                                    className="text-gray-500 hover:text-gray-700 text-xs"
                                                >
                                                    Detail
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/patients/${patient.id}/edit`)}
                                                    className="text-blue-500 hover:underline text-xs font-medium"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(patient.id, patient.name)}
                                                    className="text-red-500 hover:underline text-xs font-medium"
                                                >
                                                    Hapus
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


            {meta && meta.last_page > 1 && (
                <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Total: {meta.total} pasien</span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-3 py-1.5 border rounded-lg disabled:opacity-40 hover:bg-gray-50"
                        >
                            ← Prev
                        </button>
                        <span className="px-3 py-1.5">
                            {page} / {meta.last_page}
                        </span>
                        <button
                            onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
                            disabled={page === meta.last_page}
                            className="px-3 py-1.5 border rounded-lg disabled:opacity-40 hover:bg-gray-50"
                        >
                            Next →
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
