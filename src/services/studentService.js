import apiClient from './apiClient';

export const studentService = {
  getDashboard: () => apiClient.get('/students/dashboard'),
  getProfile: () => apiClient.get('/students/me'),
  updateProfile: (payload) => apiClient.put('/students/me', payload),
  uploadResume: (formData) =>
    apiClient.post('/students/me/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};
