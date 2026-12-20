import apiClient from './apiClient';

export const teamService = {
  list: () => apiClient.get('/teams'),
  create: (payload) => apiClient.post('/teams', payload),
  invite: (teamId, payload) => apiClient.post(`/teams/${teamId}/invite`, payload),
  respondInvitation: (invitationId, accept) =>
    apiClient.patch(`/teams/invitations/${invitationId}`, { accept }),
};
