import apiClient from './apiClient';

export const aiService = {
  analyzeSkillGap: (payload) => apiClient.post('/ai/skill-gap', payload),
  getConversations: () => apiClient.get('/ai/conversations'),
  sendMessage: (payload) => apiClient.post('/ai/chat', payload),
  clearConversation: (id) => apiClient.delete(`/ai/conversations/${id}`),
};
