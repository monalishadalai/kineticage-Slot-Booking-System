import api from './api';

export const createBooking = (data) => api.post('/bookings', data).then((r) => r.data);
export const fetchMyBookings = () => api.get('/bookings/my').then((r) => r.data);
export const fetchAllBookings = () => api.get('/bookings').then((r) => r.data);
export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`).then((r) => r.data);
export const rescheduleBooking = (id, newSlotId) =>
  api.put(`/bookings/${id}/reschedule`, { newSlotId }).then((r) => r.data);
