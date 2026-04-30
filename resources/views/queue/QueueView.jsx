import { useEffect, useState } from 'react'
import { useQueueViewModel, POLYCLINICS } from '../../js/viewmodels/useQueueViewModel'
import { usePatientViewModel } from '../../js/viewmodels/usePatientViewModel'
import Badge from '../../js/components/ui/Badge'
import Alert from '../../js/components/ui/Alert'

const STATUS_OPTIONS = [
    { value: '', label: 'Semua Status' },
    { value: 'waiting', label: 'Menunggu' },
    { value: 'in_progress', label: 'Dipanggil' },
    { value: 'done', label: 'Selesai' },
    { value: 'cancelled', label: 'Dibatalkan' },
]

export default function QueueView() {
    const {
        queues, stats, loading, errors, meta,
        selectedPolyclinic, setSelectedPolyclinic,
        selectedDate, setSelectedDate,
        selectedStatus, setSelectedStatus,
        fetchQueues, fetchStats,
        registerQueue, callNext, updateStatus,
    } = useQueueViewModel()

    const { patients, fetchPatients } = usePatientViewModel()

    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState({ patient_id: '', complaint: '' })
    const [alert, setAlert] = useState(null)
    const [formErrors, setFormErrors] = useState({})

    useEffect(() => {
        fetchQueues()
        fetchStats()
    }, [selectedPolyclinic, selectedDate, selectedStatus])

    useEffect(() => {
        fetchPatients({ per_page: 100 })
    }, [])

    const showAlert = (type, message) => {
        setAlert({ type, message })
        setTimeout(() => setAlert(null), 5000)
    }

    const handleRegister = async (e) => {
        e.preventDefault()
        const result = await registerQueue({
            ...form,
            polyclinic: selectedPolyclinic,
        })
        if (result.success) {
            showAlert('success', result.message)
            setForm({ patient_id: '', complaint: '' })
            setFormErrors({})
            setShowForm(false)
        } else {
            setFormErrors(result.errors || {})
        }
    }

    const handleCallNext = async () => {
        const result = await callNext()
        console.log(result)
        if (result.success) showAlert('success', result.message)
        else showAlert('warning', result.message || 'Tidak ada antrian')
    }

    const handleStatusChange = async (id, status) => {
        const result = await updateStatus(id, status)
        if (result.success) showAlert('success', result.message)
        else showAlert('error', result.message)
    }

    console.log(stats?.next?.queue_number
        ? String(stats.next.queue_number).padStart(3, '0')
        : '-')

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Manajemen Antrian</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                    + Daftar Antrian
                </button>
            </div>

            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

            {/* Poli Selector */}
            <div className="flex gap-2 flex-wrap">
                {POLYCLINICS.map(poli => (
                    <button
                        key={poli.value}
                        onClick={() => setSelectedPolyclinic(poli.value)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition
                            ${selectedPolyclinic === poli.value
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
                            }`}
                    >
                        {poli.label}
                    </button>
                ))}
            </div>


            {stats && (
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                    {[
                        { label: 'Total', value: stats.total, color: 'bg-white' },
                        { label: 'Menunggu', value: stats.waiting, color: 'bg-yellow-50' },
                        { label: 'Dipanggil', value: stats.in_progress, color: 'bg-blue-50' },
                        { label: 'Selesai', value: stats.done, color: 'bg-green-50' },
                        { label: 'Dibatalkan', value: stats.cancelled, color: 'bg-red-50' },
                        { label: 'Nomor Saat Ini', value: stats.current?.queue_number ? String(stats.current.queue_number).padStart(3, '0') : '-', color: 'bg-purple-50' },
                    ].map(s => (
                        <div key={s.label} className={`${s.color} border border-gray-100 rounded-xl p-3 text-center shadow-sm`}>
                            <div className="text-2xl font-bold text-gray-800">{s.value}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                        </div>
                    ))}
                </div>
            )}

            {showForm && (
                <div className="bg-white rounded-xl shadow p-5 border border-blue-100">
                    <h3 className="font-semibold text-gray-800 mb-4">
                        Daftar Antrian — {POLYCLINICS.find(p => p.value === selectedPolyclinic)?.label}
                    </h3>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Pasien <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={form.patient_id}
                                onChange={e => {
                                    setForm(prev => ({ ...prev, patient_id: e.target.value }))
                                    if (formErrors.patient_id) setFormErrors(prev => ({ ...prev, patient_id: '' }))
                                }}
                                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2
                                    ${formErrors.patient_id ? 'border-red-400 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
                            >
                                <option value="">-- Pilih Pasien --</option>
                                {patients.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} — {p.nik}</option>
                                ))}
                            </select>
                            {formErrors.patient_id && (
                                <p className="text-red-500 text-xs mt-1">{formErrors.patient_id}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Keluhan</label>
                            <textarea
                                value={form.complaint}
                                onChange={e => setForm(prev => ({ ...prev, complaint: e.target.value }))}
                                rows={2}
                                placeholder="Keluhan utama pasien (opsional)..."
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                            />
                        </div>
                        <div className="flex gap-3">
                            <button type="button" onClick={() => setShowForm(false)}
                                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50">
                                Batal
                            </button>
                            <button type="submit" disabled={loading}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium disabled:opacity-60">
                                {loading ? 'Mendaftarkan...' : 'Daftarkan'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="flex gap-3 flex-wrap items-center">
                <input
                    type="date"
                    value={selectedDate}
                    onChange={e => setSelectedDate(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <select
                    value={selectedStatus}
                    onChange={e => setSelectedStatus(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                    {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                {(selectedDate || selectedStatus) && (
                    <button
                        onClick={() => { setSelectedDate(''); setSelectedStatus('') }}
                        className="text-sm text-gray-400 hover:text-red-500"
                    >
                        Reset Filter
                    </button>
                )}
                <div className="ml-auto">
                    <button
                        onClick={handleCallNext}

                        disabled={loading || stats?.waiting === 0}
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-semibold disabled:opacity-60"
                    >

                        Panggil No. {stats?.next?.queue_number ? String(stats.next.queue_number).padStart(3, '0') : '-'}
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600 text-left">
                        <tr>
                            <th className="py-3 px-4 font-medium">No. Antri</th>
                            <th className="py-3 px-4 font-medium">Pasien</th>
                            <th className="py-3 px-4 font-medium">Keluhan</th>
                            <th className="py-3 px-4 font-medium">Waktu</th>
                            <th className="py-3 px-4 font-medium">Status</th>
                            <th className="py-3 px-4 font-medium">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan={6} className="py-10 text-center text-gray-400">Memuat antrian...</td></tr>
                        ) : queues.length === 0 ? (
                            <tr><td colSpan={6} className="py-10 text-center text-gray-400">Belum ada antrian</td></tr>
                        ) : queues.map(q => (
                            <tr key={q.id} className={`hover:bg-gray-50 ${q.status === 'in_progress' ? 'bg-blue-50' : ''}`}>
                                <td className="py-3 px-4">
                                    <span className="font-bold text-xl text-blue-700">{q.queue_display}</span>
                                </td>
                                <td className="py-3 px-4">
                                    <div className="font-medium text-gray-800">{q.patient?.name}</div>
                                    <div className="text-gray-400 text-xs">{q.patient?.nik}</div>
                                </td>
                                <td className="py-3 px-4 text-gray-600 max-w-xs">
                                    <span className="line-clamp-2">{q.complaint || '-'}</span>
                                </td>
                                <td className="py-3 px-4 text-gray-500 text-xs">
                                    <div>Daftar: {q.created_at}</div>
                                    {q.called_at && <div>Dipanggil: {q.called_at}</div>}
                                    {q.done_at && <div>Selesai: {q.done_at}</div>}
                                </td>
                                <td className="py-3 px-4"><Badge status={q.status} /></td>
                                <td className="py-3 px-4">
                                    <div className="flex flex-col gap-1">
                                        {q.status === 'waiting' && (
                                            <button
                                                onClick={() => handleStatusChange(q.id, 'cancelled')}
                                                className="text-red-500 hover:underline text-xs"
                                            >
                                                Batalkan
                                            </button>
                                        )}
                                        {q.status === 'in_progress' && (
                                            <button
                                                onClick={() => handleStatusChange(q.id, 'done')}
                                                className="text-green-600 hover:underline text-xs font-medium"
                                            >
                                                ✓ Selesai
                                            </button>
                                        )}
                                        {q.status === 'cancelled' && (
                                            <button
                                                onClick={() => handleStatusChange(q.id, 'waiting')}
                                                className="text-blue-500 hover:underline text-xs"
                                            >
                                                Aktifkan
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {meta && (
                <p className="text-sm text-gray-500">
                    Menampilkan {queues.length} dari {meta.total} antrian
                </p>
            )}
        </div>
    )
}
