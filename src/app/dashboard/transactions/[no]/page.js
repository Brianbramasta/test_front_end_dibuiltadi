// src/app/dashboard/transactions/[no]/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { transactionService } from '@/services/transactionService';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function TransactionDetailPage({ params }) {
  const { accessToken } = useAuth();
  const router = useRouter();
  const { no } = params;
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransaction();
  }, [accessToken, no]);

  const fetchTransaction = async () => {
    if (!accessToken || !no) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await transactionService.getTransactionDetail(accessToken, no);
      // Handle the correct response structure
      setTransaction(response.data || response);
    } catch (err) {
      setError(err.message || 'Failed to fetch transaction');
      console.error('Error fetching transaction:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.push('/dashboard/transactions');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
            {error}
          </div>
          <Button onClick={handleBack} variant="secondary">
            Back to Transactions
          </Button>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="bg-yellow-50 text-yellow-500 p-3 rounded mb-4">
            Transaction not found
          </div>
          <Button onClick={handleBack} variant="secondary">
            Back to Transactions
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Transaction Details</h1>
        </div>
        
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Transaction Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Reference No</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.referenceNo || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Date Order</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.dateOrder || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Date Due</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.dateDue || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Paid At</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.paidAt || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Amount Due</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {transaction.amountDue ? `Rp ${parseFloat(transaction.amountDue).toLocaleString()}` : 'Rp 0'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Amount Untaxed</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {transaction.amountUntaxed ? `Rp ${parseFloat(transaction.amountUntaxed).toLocaleString()}` : 'Rp 0'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Amount Total</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {transaction.amountTotal ? `Rp ${parseFloat(transaction.amountTotal).toLocaleString()}` : 'Rp 0'}
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Customer Name</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {transaction.customer?.name || 'N/A'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Customer Code</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {transaction.customer?.code || 'N/A'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Sales</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.sales || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Created At</label>
                  <p className="mt-1 text-sm text-gray-900">{transaction.createdAt || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-end space-x-4">
            <Button onClick={handleBack} variant="secondary">
              Back to Transactions
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}