// src/app/dashboard/transactions/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/contexts/AlertContext';
import { validateDateRange } from '@/utils/dateValidation';
import { useRouter } from 'next/navigation';
import { transactionService } from '@/services/transactionService';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';
import { format } from 'date-fns';

export default function TransactionsPage() {
  const { accessToken } = useAuth();
  const router = useRouter();
  const { showAlert, showLoading, hideLoading } = useAlert();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 10,
    total: 0,
    totalPages: 1
  });
  const [filters, setFilters] = useState({
    search: '',
    customerCode: '',
    salesCode: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    fetchTransactions();
  }, [accessToken, pagination.page, filters]);

  const fetchTransactions = async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    showLoading();
    
    try {
      const params = {
        page: pagination.page,
        perPage: pagination.perPage,
        sortBy: 'created_at',
        sortDirection: 'desc',
        ...filters
      };
      
      const response = await transactionService.getAllTransactions(accessToken, params);
      
      // Handle the correct response structure
      setTransactions(response.items || []);
      setPagination({
        page: response.currentPage || 1,
        perPage: response.perPage || 10,
        total: response.total || 0,
        totalPages: response.lastPage || 1
      });
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch transactions';
      setError(errorMessage);
      showAlert(errorMessage, 'error');
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
      hideLoading();
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      page: newPage
    }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...filters,
      [name]: value
    };

    // Validate date range if either date is changed
    if (name === 'startDate' || name === 'endDate') {
      if (!validateDateRange(newFilters.startDate, newFilters.endDate)) {
        showAlert('Start date cannot be greater than end date', 'error');
        return;
      }
    }

    setFilters(newFilters);
  };

  const handleViewTransaction = (transaction) => {
    router.push(`/dashboard/transactions/${transaction.referenceNo}`);
  };

  const handleRefresh = () => {
    fetchTransactions();
  };

  const columns = [
    {
      header: 'Reference No',
      accessor: 'referenceNo'
    },
    {
      header: 'Customer',
      accessor: 'customer',
      render: (customer) => customer ? customer.name : 'N/A'
    },
    {
      header: 'Sales',
      accessor: 'sales'
    },
    {
      header: 'Amount Total',
      accessor: 'amountTotal',
      render: (value) => value ? `Rp ${parseFloat(value).toLocaleString()}` : 'Rp 0'
    },
    {
      header: 'Date Order',
      accessor: 'dateOrder'
    },
    {
      header: 'Created At',
      accessor: 'createdAt'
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
        
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by invoice number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer Code</label>
              <input
                type="text"
                name="customerCode"
                value={filters.customerCode}
                onChange={handleFilterChange}
                placeholder="Customer code"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sales Code</label>
              <input
                type="text"
                name="salesCode"
                value={filters.salesCode}
                onChange={handleFilterChange}
                placeholder="Sales code"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleRefresh} variant="primary" className="w-full">
                Refresh
              </Button>
            </div>
          </div>
        </Card>
        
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