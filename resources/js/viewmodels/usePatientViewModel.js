import { useState, useCallback } from 'react'
import { patientApi } from '../api/patientApi'

const validatePatient = (data) => {
    const errors = {}
    if (!data.full_name?.trim()) errors.full_name = 'Nama wajib diisi'
    else if (data.full_name.trim().length < 3) errors.full_name = 'Nama minimal 3 karakter'

    if (!data.identifier) errors.identifier = 'NIK wajib diisi'
    else if (!/^\d{16}$/.test(data.identifier)) errors.identifier = 'identifier harus 16 digit angka'

    if (!data.gender) errors.gender = 'Jenis kelamin wajib dipilih'

    if (!data.birth_date) errors.birth_date = 'Tanggal lahir wajib diisi'
    else if (new Date(data.birth_date) >= new Date())
        errors.birth_date = 'Tanggal lahir tidak valid'

    if (!data.phone_number?.trim()) errors.phone_number = 'Nomor telepon wajib diisi'
    else if (!/^(\+62|62|0)[0-9]{8,12}$/.test(data.phone_number))
        errors.phone_number = 'Format nomor telepon tidak valid'

    if (!data.address?.trim()) errors.address = 'Alamat wajib diisi'
    else if (data.address.trim().length < 10) errors.address = 'Alamat terlalu pendek'

    return errors
}

export function usePatientViewModel() {
    const [patients, setPatients] = useState([])
    const [patient, setPatient] = useState(null)
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const [meta, setMeta] = useState(null)

    const fetchPatients = useCallback(async (params = {}) => {
        setLoading(true)
        try {
            const { data } = await patientApi.getAll(params)
            setPatients(data.data)
            setMeta(data.meta)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }, [])

    const fetchPatient = useCallback(async (id) => {
        setLoading(true)
        try {
            const { data } = await patientApi.getById(id)
            setPatient(data.data)
            return data.data
        } finally {
            setLoading(false)
        }
    }, [])

    const createPatient = useCallback(async (formData) => {
        const validationErrors = validatePatient(formData)
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors)
            return { success: false, errors: validationErrors }
        }
        setLoading(true); setErrors({})
        try {
            const { data } = await patientApi.create(formData)
            setPatients(prev => [data.data, ...prev])
            return { success: true, data: data.data, message: data.message }
        } catch (err) {
            console.log(err)
            const serverErrors = err.response?.data?.errors || {}
            setErrors(serverErrors)
            return { success: false, errors: serverErrors }
        } finally {
            setLoading(false)
        }
    }, [])

    const updatePatient = useCallback(async (id, formData) => {
        const validationErrors = validatePatient(formData)
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors)
            return { success: false, errors: validationErrors }
        }
        setLoading(true); setErrors({})
        try {
            const { data } = await patientApi.update(id, formData)
            setPatients(prev => prev.map(p => p.id === id ? data.data : p))
            return { success: true, data: data.data, message: data.message }
        } catch (err) {
            const serverErrors = err.response?.data?.errors || {}
            setErrors(serverErrors)
            return { success: false, errors: serverErrors }
        } finally {
            setLoading(false)
        }
    }, [])

    const deletePatient = useCallback(async (id) => {
        setLoading(true)
        try {
            const { data } = await patientApi.delete(id)
            setPatients(prev => prev.filter(p => p.id !== id))
            return { success: true, message: data.message }
        } catch {
            return { success: false }
        } finally {
            setLoading(false)
        }
    }, [])

    const restorePatient = useCallback(async (id) => {
        try {
            const { data } = await patientApi.restore(id)
            return { success: true, data: data.data, message: data.message }
        } catch {
            return { success: false }
        }
    }, [])

    return {
        patients, patient, loading, errors, meta,
        setErrors, setPatient,
        fetchPatients, fetchPatient,
        createPatient, updatePatient,
        deletePatient, restorePatient,
    }
}
