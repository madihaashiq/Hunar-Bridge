import apiClient from './apiClient';

export const applicationService = {
  list: (params) => apiClient.get('/applications', { params }),
  create: (payload) => apiClient.post('/applications', payload),
  updateStatus: (id, payload) => apiClient.patch(`/applications/${id}/status`, payload),
  withdraw: (id) => apiClient.post(`/applications/${id}/withdraw`),
};
