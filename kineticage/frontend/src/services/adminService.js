import api from './api';

export const fetchDashboardStats = () => api.get('/admin/dashboard').then((r) => r.data);
export const fetchAllUsers = () => api.get('/admin/users').then((r) => r.data);
export const toggleUserStatus = (id) => api.put(`/admin/users/${id}/toggle-status`).then((r) => r.data);
