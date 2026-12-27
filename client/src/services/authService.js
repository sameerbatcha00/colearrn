import { apiRequest } from './api';

export const authService = {
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: payload,
    }),

  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: payload,
    }),

  getMe: () => apiRequest('/auth/me'),

  changePassword: (payload) =>
    apiRequest('/auth/change-password', {
      method: 'PUT',
      body: payload,
    }),

  forgotPassword: (email) =>
    apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: { email },
    }),

  resetPassword: (payload) =>
    apiRequest('/auth/reset-password', {
      method: 'POST',
      body: payload,
    }),
};
