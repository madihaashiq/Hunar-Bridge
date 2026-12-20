import apiClient from './apiClient';

export const portfolioService = {
  getByStudentId: (studentId) => apiClient.get(`/portfolio/${studentId}`),
  exportPortfolio: () => apiClient.get('/portfolio/me/export', { responseType: 'blob' }),
};
