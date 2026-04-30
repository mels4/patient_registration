import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePatientViewModel } from '../../js/viewmodels/usePatientViewModel'
import Badge from '../../js/components/ui/Badge'

export default function PatientDetailView() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { patient, loading, fetchPatient } = usePatientViewModel()

    useEffect(() => { fetchPatient(id) }, [id])

    if (loading) return <div className="text-center py-20 text-gray-400">Memuat...</div>
    if (!patient) return null

    return (
        <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
                <button onClick={() => navigate('/patients')} className="text-gray-400 hover:text-gray-600">← Kembali</button>
                <h2 className="text-xl font-bold text-gray-800">Detail Pasien</h2>
                <button
                    onClick={() => navigate(`/patients/${id}/edit`)}
                    className="ml-auto bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-1.5 rounded-lg text-sm font-medium"
                >
                    Edit
                </button>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                    {[
                        { label: 'Nama', value: patient.name },
                        { label: 'NIK', value: patient.nik },
                        { label: 'Jenis Kelamin', value: patient.gender_label },
                        { label: 'Usia', value: `${patient.age} tahun` },
                        { label: 'Tanggal Lahir', value: patient.birth_date },
                        { label: 'Telepon', value: patient.phone },
                        { label: 'Golongan Darah', value: patient.blood_type || '-' },
                        { label: 'Terdaftar', value: patient.created_at },
                    ].map(item => (
                        <div key={item.label}>
                            <div className="text-gray-400 text-xs mb-0.5">{item.label}</div>
                            <div className="font-medium text-gray-800">{item.value}</div>
                        </div>
                    ))}
                    <div className="col-span-2">
                        <div className="text-gray-400 text-xs mb-0.5">Alamat</div>
                        <div className="font-medium text-gray-800">{patient.address}</div>
                    </div>
                    {patient.allergies && (
                        <div className="col-span-2">
                            <div className="text-gray-400 text-xs mb-0.5">Alergi</div>
                            <div className="font-medium text-orange-700 bg-orange-50 rounded px-2 py-1">{patient.allergies}</div>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-800">Riwayat Antrian</h3>
                </div>
                {patient.queues?.length === 0 ? (
                    <p className="text-center py-8 text-gray-400 text-sm">Belum ada riwayat antrian</p>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                <th className="py-2 px-4 text-left font-medium">No</th>
                                <th className="py-2 px-4 text-left font-medium">Tanggal</th>
                                <th className="py-2 px-4 text-left font-medium">Poli</th>
                                <th className="py-2 px-4 text-left font-medium">Keluhan</th>
                                <th className="py-2 px-4 text-left font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {patient.queues?.map(q => (
                                <tr key={q.id}>
                                    <td className="py-2 px-4 font-bold text-blue-600">{q.queue_display}</td>
                                    <td className="py-2 px-4 text-gray-600">{q.queue_date_label}</td>
                                    <td className="py-2 px-4 text-gray-600">{q.polyclinic_label}</td>
                                    <td className="py-2 px-4 text-gray-600">{q.complaint || '-'}</td>
                                    <td className="py-2 px-4"><Badge status={q.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
