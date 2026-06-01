import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach token from storage on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('jc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global error handling
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('jc_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

// ── Namespaced service methods ──

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me')
};

export const offersService = {
  getAll: (params) => api.get('/offers', { params }),
  getOne: (id) => api.get(`/offers/${id}`),
  create: (data) => api.post('/offers', data),
  update: (id, data) => api.put(`/offers/${id}`, data),
  delete: (id) => api.delete(`/offers/${id}`),
  getMine: () => api.get('/offers/company/my')
};

export const applicationsService = {
  apply: (offerId, coverLetter) => api.post('/applications', { offerId, coverLetter }),
  getMine: () => api.get('/applications/my'),
  getForCompany: (params) => api.get('/applications/company', { params }),
  updateStatus: (id, data) => api.put(`/applications/${id}/status`, data)
};

export const studentsService = {
  getProfile: () => api.get('/students/profile'),
  updateProfile: (data) => api.put('/students/profile', data),
  uploadCV: (formData) => api.post('/students/upload-cv', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  search: (params) => api.get('/students/search', { params }),
  saveOffer: (offerId) => api.post(`/students/save-offer/${offerId}`),
  getSaved: () => api.get('/students/saved-offers')
};

export const companiesService = {
  getProfile: () => api.get('/companies/profile'),
  updateProfile: (data) => api.put('/companies/profile', data),
  uploadLogo: (formData) => api.post('/companies/upload-logo', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getOne: (id) => api.get(`/companies/${id}`)
};

export const messagesService = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (userId) => api.get(`/messages/${userId}`),
  send: (receiverId, content) => api.post('/messages', { receiverId, content })
};

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  getCompanies: (params) => api.get('/admin/companies', { params }),
  verifyCompany: (id, data) => api.put(`/admin/companies/${id}/verify`, data),
  getPendingOffers: () => api.get('/admin/offers/pending'),
  moderateOffer: (id, status) => api.put(`/admin/offers/${id}/moderate`, { status })
};
