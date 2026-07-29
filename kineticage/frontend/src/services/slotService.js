import api from './api';

export const fetchSlots = (serviceId) => api.get('/slots', { params: { serviceId } }).then((r) => r.data);
export const fetchAllSlots = (params = {}) => api.get('/slots/all', { params }).then((r) => r.data);
export const createSlot = (data) => api.post('/slots', data).then((r) => r.data);
export const deleteSlot = (id) => api.delete(`/slots/${id}`).then((r) => r.data);
