import api from './axios'

export const queueApi = {
    getAll: (params) => api.get('/patient/register', { params }),
    getById: (id) => api.get(`/patient/register/${id}`),
    create: (data) => api.post('/patient/register', data),
    getStats: (polyclinic) => api.get('/patient/register/stats', { params: { polyclinic } }),
    callNext: (polyclinic) => api.post('/patient/register/next', { polyclinic }),
    updateStatus: (id, status) => api.patch(`/patient/register/${id}/status`, { status }),
}
