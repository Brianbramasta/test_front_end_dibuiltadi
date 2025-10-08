// src/services/provinceService.js
import { apiClient } from './api';

export const provinceService = {
  // Get all provinces
  async getAllProvinces(accessToken) {
    return apiClient.get('/api/v1/provinces/list', {
      'Authorization': `Bearer ${accessToken}`,
    });
  },
};