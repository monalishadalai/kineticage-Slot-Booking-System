import api from './api';

export const fetchServices = (params = {}) => api.get('/services', { params }).then((r) => r.data);
export const fetchServiceById = (id) => api.get(`/services/${id}`).then((r) => r.data);
export const createService = (data) => api.post('/services', data).then((r) => r.data);
export const updateService = (id, data) => api.put(`/services/${id}`, data).then((r) => r.data);
export const deleteService = (id) => api.delete(`/services/${id}`).then((r) => r.data);
