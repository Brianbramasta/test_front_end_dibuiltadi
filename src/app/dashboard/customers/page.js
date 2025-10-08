// src/app/dashboard/customers/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';

export default function CustomersPage() {
  const { accessToken } = useAuth();
  const router = useRouter();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 10,
    total: 0,
    totalPages: 1
  });

  useEffect(() => {
    fetchCustomers();
  }, [accessToken, pagination.page]);

  const fetchCustomers = async () => {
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
      
      const response = await customerService.getAllCustomers(accessToken, params);
      
      // Handle the correct response structure
      setCustomers(response.data || []);
      setPagination({
        page: response.page || 1,
        perPage: response.perPage || 10,
        total: response.total || 0,
        totalPages: response.totalPages || 1
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch customers');
      console.error('Error fetching customers:', err);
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

  const handleViewCustomer = (customer) => {
    router.push(`/dashboard/customers/${customer.code}`);
  };

  const handleAddCustomer = () => {
    router.push('/dashboard/customers/add');
  };

  const columns = [
    {
      header: 'Code',
      accessor: 'code'
    },
    {
      header: 'Name',
      accessor: 'name'
    },
    {
      header: 'Phone',
      accessor: 'phone'
    },
    {
      header: 'Email',
      accessor: 'email'
    },
    {
      header: 'Address',
      accessor: 'address'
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">All Customers</h1>
          <Button onClick={handleAddCustomer} variant="primary">
            Add Customer
          </Button>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <Card>
          <Table 
            columns={columns} 
            data={customers} 
            onRowClick={handleViewCustomer}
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