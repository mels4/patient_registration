import api from './axios'

export const patientApi = {
    getAll: (params) => api.get('/patient', { params }),
    getById: (id) => api.get(`/patient/${id}`),
    create: (data) => api.post('/patient', data),
    update: (id, data) => api.put(`/patient/${id}`, data),
    delete: (id) => api.delete(`/patient/${id}`),
    restore: (id) => api.post(`/patient/${id}/restore`),
    forceDelete: (id) => api.delete(`/patient/${id}/force`),
}
