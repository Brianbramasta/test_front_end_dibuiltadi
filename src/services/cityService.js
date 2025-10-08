// src/services/cityService.js
import { apiClient } from './api';

export const cityService = {
  // Get all cities
  async getAllCities(accessToken) {
    return apiClient.get('/api/v1/cities/list', {
      'Authorization': `Bearer ${accessToken}`,
    });
  },
};