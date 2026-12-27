import { apiRequest } from './api';

export const studentService = {
  // Profile
  getProfile: () => apiRequest('/students/profile'),

  updateProfile: (payload) =>
    apiRequest('/students/profile', {
      method: 'PUT',
      body: payload,
    }),

  deleteProfile: () =>
    apiRequest('/students/profile', {
      method: 'DELETE',
    }),

  uploadAvatar: (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return apiRequest('/students/profile/avatar', {
      method: 'POST',
      body: formData,
    });
  },

  removeAvatar: () =>
    apiRequest('/students/profile/avatar', {
      method: 'DELETE',
    }),

  markNotificationsRead: () =>
    apiRequest('/students/notifications/read', {
      method: 'PUT',
    }),

  // Technical Skills
  getTechnicalSkills: () => apiRequest('/students/technical-skills'),

  addTechnicalSkill: (payload) =>
    apiRequest('/students/technical-skills', {
      method: 'POST',
      body: payload,
    }),

  updateTechnicalSkill: (skillId, payload) =>
    apiRequest(`/students/technical-skills/${skillId}`, {
      method: 'PUT',
      body: payload,
    }),

  deleteTechnicalSkill: (skillId) =>
    apiRequest(`/students/technical-skills/${skillId}`, {
      method: 'DELETE',
    }),

  // Non-Technical Skills
  getNonTechnicalSkills: () => apiRequest('/students/non-technical-skills'),

  addNonTechnicalSkill: (payload) =>
    apiRequest('/students/non-technical-skills', {
      method: 'POST',
      body: payload,
    }),

  updateNonTechnicalSkill: (skillId, payload) =>
    apiRequest(`/students/non-technical-skills/${skillId}`, {
      method: 'PUT',
      body: payload,
    }),

  deleteNonTechnicalSkill: (skillId) =>
    apiRequest(`/students/non-technical-skills/${skillId}`, {
      method: 'DELETE',
    }),

  // Learning Interests
  getInterests: () => apiRequest('/students/interests'),

  updateInterests: (learningInterests) =>
    apiRequest('/students/interests', {
      method: 'PUT',
      body: { learningInterests },
    }),
};
