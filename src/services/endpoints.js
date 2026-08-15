import api from './api';

export const authAPI = {
  login: (payload) => api.post('/auth/login', payload),
  logout: () => api.post('/auth/logout'),
  verify: () => api.get('/auth/verify'),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
};

export const donationsAPI = {
  list: (params) => api.get('/donations', { params }),
  get: (id) => api.get(`/donations/${id}`),
  create: (data) => api.post('/donations', data),
  update: (id, data) => api.put(`/donations/${id}`, data),
  remove: (id) => api.delete(`/donations/${id}`),
};

export const donorsAPI = {
  list: (params) => api.get('/donors', { params }),
  get: (id) => api.get(`/donors/${id}`),
  history: (id) => api.get(`/donors/${id}/history`),
  update: (id, data) => api.put(`/donors/${id}`, data),
  remove: (id) => api.delete(`/donors/${id}`),
};

export const expensesAPI = {
  list: (params) => api.get('/expenses', { params }),
  create: (data) => api.post('/expenses', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/expenses/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => api.delete(`/expenses/${id}`),
};

export const receiptsAPI = {
  list: (params) => api.get('/receipts', { params }),
  generate: (donationId) => api.post(`/receipts/generate/${donationId}`),
  get: (receiptNumber) => api.get(`/receipts/${receiptNumber}`),
  download: (receiptNumber) =>
    api.get(`/receipts/download/${receiptNumber}`, { responseType: 'blob' }),
  whatsapp: (data) => api.post('/receipts/send-whatsapp', data),
  email: (data) => api.post('/receipts/send-email', data),
};

export const reportsAPI = {
  dashboard: () => api.get('/reports/dashboard'),
  daily: () => api.get('/reports/daily'),
  weekly: () => api.get('/reports/weekly'),
  monthly: () => api.get('/reports/monthly'),
  yearly: () => api.get('/reports/yearly'),
  donationSummary: (params) => api.get('/reports/donation-summary', { params }),
  expenseSummary: (params) => api.get('/reports/expense-summary', { params }),
  villageWise: () => api.get('/reports/village-wise'),
  paymentMethod: () => api.get('/reports/payment-method'),
  topDonors: (params) => api.get('/reports/top-donors', { params }),
  categoryWise: () => api.get('/reports/category-wise'),
  export: (format) => api.get('/reports/export', { params: { format }, responseType: 'blob' }),
};

export const eventsAPI = {
  list: (params) => api.get('/events', { params }),
  create: (data) => api.post('/events', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/events/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => api.delete(`/events/${id}`),
};

export const galleryAPI = {
  list: (params) => api.get('/gallery', { params }),
  upload: (data) => api.post('/gallery', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/gallery/${id}`, data),
  remove: (id) => api.delete(`/gallery/${id}`),
};

export const progressAPI = {
  get: () => api.get('/progress'),
  create: (data) => api.post('/progress', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => api.put(`/progress/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export const adminsAPI = {
  list: () => api.get('/admins'),
  create: (data) => api.post('/admins', data),
  remove: (id) => api.delete(`/admins/${id}`),
  updateRole: (id, role) => api.put(`/admins/${id}/role`, { role }),
};

export const settingsAPI = {
  get: () => api.get('/settings'),
  public: () => api.get('/settings/public'),
  update: (data) => api.put('/settings', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export const publicAPI = {
  home: () => api.get('/public/home'),
  searchDonations: (mobile) => api.get('/public/donations/search', { params: { mobile } }),
  contact: (data) => api.post('/public/contact', data),
  verifyReceipt: (receiptNumber) => api.get(`/public/receipts/${receiptNumber}`),
};
