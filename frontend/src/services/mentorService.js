import apiClient from './apiClient';

export const mentorService = {
  getProfile: () => apiClient.get('/mentors/me'),
  updateProfile: (payload) => apiClient.put('/mentors/me', payload),
  getProjects: () => apiClient.get('/mentors/projects'),
  getSessions: () => apiClient.get('/mentors/sessions'),
  scheduleSession: (payload) => apiClient.post('/mentors/sessions', payload),
};
