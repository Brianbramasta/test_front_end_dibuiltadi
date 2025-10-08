// src/services/summaryService.js
import { apiClient } from './api';

export const summaryService = {
  // Get daily transactions
  async getDailyTransactions(accessToken, params) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/summaries/daily-transactions?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get monthly transactions
  async getMonthlyTransactions(accessToken, params) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/summaries/monthly-transactions?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get yearly transactions
  async getYearlyTransactions(accessToken, params) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/summaries/yearly-transactions?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get top customers
  async getTopCustomers(accessToken, params) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/summaries/top-customers?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },
};