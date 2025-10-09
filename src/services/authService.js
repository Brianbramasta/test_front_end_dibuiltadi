// src/services/authService.js
import { apiClient } from './api';

export const authService = {
  // Register a new user
  async register(userData) {
    return apiClient.post('/api/v1/auth/register', userData,{
        "Content-Type": "application/json",
      });
  },

  // Login user
  async login(credentials) {
    return apiClient.post('/api/v1/auth/login', credentials,   {
        "Content-Type": "application/json",
      });
  },

  // Logout user
  async logout() {
    return apiClient.post('/api/v1/auth/logout');
  },

  // Get user profile
  async getProfile(accessToken) {
    return apiClient.get('/api/v1/auth/profile', {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Update user password
  async updatePassword(passwordData, accessToken) {
    return apiClient.put('/api/v1/auth/password', passwordData, {
      'Authorization': `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    });
  },
};