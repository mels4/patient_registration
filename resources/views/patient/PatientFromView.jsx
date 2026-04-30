import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePatientViewModel } from '../../js/viewmodels/usePatientViewModel'
import Input from '../../js/components/ui/Input'
import Alert from '../../js/components/ui/Alert'

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const EMPTY_FORM = {
    full_name: '',
    identifier: '',
    gender: '',
    birth_date: '',
    birth_place: '',
    phone_number: '',
    address: '',
    blood_type: '',
    allergies: '',
}

export default function PatientFormView() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { createPatient, updatePatient, fetchPatient, errors, setErrors, loading } = usePatientViewModel()

    const [form, setForm] = useState(EMPTY_FORM)
    const [alert, setAlert] = useState(null)
    const isEdit = Boolean(id)

    useEffect(() => {
        if (isEdit) {
            fetchPatient(id).then(data => {
                if (data) setForm({
                    full_name: data.name ?? '',
                    identifier: data.nik ?? '',
                    gender: data.gender ?? '',
                    birth_date: data.birth_date ?? '',
                    birth_place: data.birth_place ?? '',
                    phone_number: data.phone_number ?? '',
                    address: data.address ?? '',
                    blood_type: data.blood_type ?? '',
                    allergies: data.allergies ?? '',
                })
            })
        }
    }, [id])

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
        if (errors[e.target.name]) {
            setErrors(prev => ({ ...prev, [e.target.name]: '' }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const result = isEdit
            ? await updatePatient(id, form)
            : await createPatient(form)

        if (result.success) {
            navigate('/patients')
        } else if (result.message) {
            setAlert({ type: 'error', message: result.message })
        }
    }

    return (
        <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
                <button onClick={() => navigate('/patients')} className="text-gray-400 hover:text-gray-600">
                    ← Kembali
                </button>
                <h2 className="text-xl font-bold text-gray-800">
                    {isEdit ? 'Edit Data Pasien' : 'Tambah Pasien Baru'}
                </h2>
            </div>

            {alert && (
                <div className="mb-4">
                    <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
                <Input
                    label="Nama Lengkap"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    error={errors.full_name}
                    placeholder="Masukkan nama lengkap"
                    required
                />

                <Input
                    label="NIK (16 digit)"
                    name="identifier"
                    value={form.identifier}
                    onChange={handleChange}
                    error={errors.identifier}
                    placeholder="3201234567890001"
                    maxLength={16}
                    required
                />

                {/* Gender */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Jenis Kelamin <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-6">
                        {[{ value: 'Men', label: 'Laki-laki' }, { value: 'Women', label: 'Perempuan' }].map(opt => (
                            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="gender"
                                    value={opt.value}
                                    checked={form.gender === opt.value}
                                    onChange={handleChange}
                                    className="text-blue-600"
                                />
                                <span className="text-sm text-gray-700">{opt.label}</span>
                            </label>
                        ))}
                    </div>
                    {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                </div>

                <Input
                    label="Tempat Lahir"
                    name="birth_place"
                    value={form.birth_place}
                    onChange={handleChange}
                    error={errors.birth_place}
                    placeholder="Contoh: Semarang"
                    required
                />

                <Input
                    label="Tanggal Lahir"
                    name="birth_date"
                    type="date"
                    value={form.birth_date}
                    onChange={handleChange}
                    error={errors.birth_date}
                    max={new Date().toISOString().split('T')[0]}
                    required
                />

                <Input
                    label="Nomor Telepon"
                    name="phone_number"
                    type="tel"
                    value={form.phone_number}
                    onChange={handleChange}
                    error={errors.phone_number}
                    placeholder="081234567890"
                    required
                />

                {/* Alamat */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alamat <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Jl. Contoh No. 1, Kel. ABC, Kec. XYZ"
                        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 transition
                            ${errors.address ? 'border-red-400 focus:ring-red-200 bg-red-50' : 'border-gray-300 focus:ring-blue-200'}`}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                {/* Golongan Darah */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Golongan Darah</label>
                    <select
                        name="blood_type"
                        value={form.blood_type}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">-- Pilih (opsional) --</option>
                        {BLOOD_TYPES.map(bt => <option key={bt} value={bt}>{bt}</option>)}
                    </select>
                </div>

                {/* Alergi */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alergi <span className="text-gray-400 text-xs">(opsional)</span>
                    </label>
                    <textarea
                        name="allergies"
                        value={form.allergies}
                        onChange={handleChange}
                        rows={2}
                        placeholder="Contoh: Penisilin, debu, seafood"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => navigate('/patients')}
                        className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-semibold transition disabled:opacity-60"
                    >
                        {loading ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Daftarkan Pasien')}
                    </button>
                </div>
            </form>
        </div>
    )
}
