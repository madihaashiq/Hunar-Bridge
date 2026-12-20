import apiClient from './apiClient';

export const companyService = {
  getDashboard: () => apiClient.get('/companies/dashboard'),
  getProfile: () => apiClient.get('/companies/me'),
  updateProfile: (payload) => apiClient.put('/companies/me', payload),
};
