// src/services/transactionService.js
import { apiClient } from './api';

export const transactionService = {
  // Get all transactions (paginated)
  async getAllTransactions(accessToken, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/api/v1/transactions?${queryString}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },

  // Get transaction detail
  async getTransactionDetail(accessToken, no) {
    return apiClient.get(`/api/v1/transactions/${no}`, {
      'Authorization': `Bearer ${accessToken}`,
    });
  },
};