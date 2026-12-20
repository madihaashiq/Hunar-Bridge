import apiClient from './apiClient';

export const adminService = {
  getAnalytics: () => apiClient.get('/admin/analytics'),
  getUsers: (params) => apiClient.get('/admin/users', { params }),
  updateUserStatus: (id, active) => apiClient.patch(`/admin/users/${id}/status`, { active }),
  verifyCompany: (id, verified) => apiClient.patch(`/admin/companies/${id}/verify`, { verified }),
  moderateProject: (id, status) => apiClient.patch(`/admin/projects/${id}/moderate`, { status }),
  getAuditLogs: (params) => apiClient.get('/admin/audit-logs', { params }),
  getAiAnalytics: () => apiClient.get('/admin/ai-analytics'),
  updateSettings: (payload) => apiClient.put('/admin/settings', payload),
};
