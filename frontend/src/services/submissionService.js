import apiClient from './apiClient';

export const submissionService = {
  list: (params) => apiClient.get('/submissions', { params }),
  create: (formData) =>
    apiClient.post('/submissions', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  review: (id, payload) => apiClient.patch(`/submissions/${id}/review`, payload),
};
