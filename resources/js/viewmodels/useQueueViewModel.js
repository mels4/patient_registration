import { useState, useCallback } from 'react'
import { queueApi } from '../api/queueApi'

export const POLYCLINICS = [
    { value: 'umum', label: 'Poli Umum' },
    { value: 'gigi', label: 'Poli Gigi' },
    { value: 'kandungan', label: 'Poli Kandungan' },
    { value: 'anak', label: 'Poli Anak' },
    { value: 'mata', label: 'Poli Mata' },
    { value: 'tht', label: 'Poli THT' },
]

const validateQueue = (data) => {
    const errors = {}
    if (!data.patient_id) errors.patient_id = 'Pilih pasien terlebih dahulu'
    if (!data.polyclinic) errors.polyclinic = 'Pilih poli tujuan'
    return errors
}

export function useQueueViewModel() {
    const [queues, setQueues] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const [meta, setMeta] = useState(null)
    const [selectedPolyclinic, setSelectedPolyclinic] = useState('umum')
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('')

    const fetchQueues = useCallback(async (overrides = {}) => {
        setLoading(true)
        try {
            const params = {
                polyclinic: selectedPolyclinic,
                ...(selectedDate && { date: selectedDate }),
                ...(selectedStatus && { status: selectedStatus }),
                ...overrides,
            }
            const { data } = await queueApi.getAll(params)
            setQueues(data.data)
            setMeta(data.meta)
        } finally {
            setLoading(false)
        }
    }, [selectedPolyclinic, selectedDate, selectedStatus])

    const fetchStats = useCallback(async () => {
        try {
            const { data } = await queueApi.getStats(selectedPolyclinic)
            setStats(data.data)
        } catch (err) {
            console.error(err)
        }
    }, [selectedPolyclinic])

    const registerQueue = useCallback(async (formData) => {
        const validationErrors = validateQueue(formData)
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors)
            return { success: false, errors: validationErrors }
        }
        setLoading(true); setErrors({})
        try {
            const { data } = await queueApi.create(formData)
            await fetchQueues()
            await fetchStats()
            return { success: true, data: data.data, message: data.message }
        } catch (err) {
            const serverErrors = err.response?.data?.errors || {}
            setErrors(serverErrors)
            return { success: false, errors: serverErrors }
        } finally {
            setLoading(false)
        }
    }, [fetchQueues, fetchStats])

    const callNext = useCallback(async () => {
        setLoading(true)
        try {
            const { data } = await queueApi.callNext(selectedPolyclinic)
            await fetchQueues()
            await fetchStats()
            return { success: true, data: data.data, message: data.message }
        } catch (err) {
            if (err.response?.status === 404) {
                return { success: false, message: 'Tidak ada antrian yang menunggu' }
            }
            return { success: false }
        } finally {
            setLoading(false)
        }
    }, [selectedPolyclinic, fetchQueues, fetchStats])

    const updateStatus = useCallback(async (id, status) => {
        try {
            const { data } = await queueApi.updateStatus(id, status)
            setQueues(prev => prev.map(q => q.id === id ? data.data : q))
            await fetchStats()
            return { success: true, message: data.message }
        } catch (err) {
            const message = err.response?.data?.message || 'Gagal mengubah status'
            return { success: false, message }
        }
    }, [fetchStats])

    return {
        queues, stats, loading, errors, meta,
        selectedPolyclinic, setSelectedPolyclinic,
        selectedDate, setSelectedDate,
        selectedStatus, setSelectedStatus,
        POLYCLINICS,
        fetchQueues, fetchStats,
        registerQueue, callNext, updateStatus,
    }
}
