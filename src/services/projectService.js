import apiClient from './apiClient';

export const projectService = {
  list: (params) => apiClient.get('/projects', { params }),
  getById: (id) => apiClient.get(`/projects/${id}`),
  create: (payload) => apiClient.post('/projects', payload),
  update: (id, payload) => apiClient.put(`/projects/${id}`, payload),
  updateStatus: (id, status) => apiClient.patch(`/projects/${id}/status`, { status }),
  remove: (id) => apiClient.delete(`/projects/${id}`),
  toggleBookmark: (id) => apiClient.post(`/projects/${id}/bookmark`),
};
