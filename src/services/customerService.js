// src/services/customerService.js
import { apiClient } from './api';

export const customerService = {
  // Get all customers (paginated)
  async getAllCustomers(accessToken, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/customers?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get simple customer list
  async getCustomerList(accessToken) {
    return apiClient.get('/api/v1/customers/list', {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get customer detail
  async getCustomerDetail(accessToken, code) {
    return apiClient.get(`/api/v1/customers/${code}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Create customer
  async createCustomer(accessToken, customerData) {
    return apiClient.post('/api/v1/customers', customerData, {
      'Authorization': `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    });
  },

  // Update customer
  async updateCustomer(accessToken, code, customerData) {
    return apiClient.put(`/api/v1/customers/${code}`, customerData, {
      'Authorization': `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    });
  },
};