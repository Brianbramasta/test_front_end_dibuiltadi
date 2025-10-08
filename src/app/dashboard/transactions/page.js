// src/app/dashboard/transactions/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { transactionService } from '@/services/transactionService';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';

export default function TransactionsPage() {
  const { accessToken } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 10,
    total: 0,
    totalPages: 1
  });

  useEffect(() => {
    fetchTransactions();
  }, [accessToken, pagination.page]);

  const fetchTransactions = async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const params = {
        page: pagination.page,
        perPage: pagination.perPage,
        sortBy: 'created_at',
        sortDirection: 'desc'
      };
      
      const response = await transactionService.getAllTransactions(accessToken, params);
      
      // Handle the correct response structure
      setTransactions(response.data || []);
      setPagination({
        page: response.page || 1,
        perPage: response.perPage || 10,
        total: response.total || 0,
        totalPages: response.totalPages || 1
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch transactions');
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
  };

  const handleViewTransaction = (transaction) => {
    router.push(`/dashboard/transactions/${transaction.no}`);
  };

  const columns = [
    {
      header: 'Invoice No',
      accessor: 'no'
    },
    {
      header: 'Customer',
      accessor: 'customerName'
    },
    {
      header: 'Date',
      accessor: 'date'
    },
    {
      header: 'Amount',
      accessor: 'amount',
      render: (value) => value ? `Rp ${parseFloat(value).toLocaleString()}` : 'Rp 0'
    },
    {
      header: 'Status',
      accessor: 'status'
    }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">All Transactions</h1>
        
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <Card>
          <Table 
            columns={columns} 
            data={transactions} 
            onRowClick={handleViewTransaction}
          />
          <Pagination 
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </Card>
      </div>
    </div>
  );
}