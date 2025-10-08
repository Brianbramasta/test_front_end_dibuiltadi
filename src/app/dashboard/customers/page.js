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
  const [filters, setFilters] = useState({
    search: '',
    provinceCode: '',
    cityCode: ''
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
        sortDirection: 'desc',
        ...filters
      };
      
      const response = await customerService.getAllCustomers(accessToken, params);
      
      // Handle the correct response structure
      setCustomers(response.items || []);
      setPagination({
        page: response.currentPage || 1,
        perPage: response.perPage || 10,
        total: response.total || 0,
        totalPages: response.lastPage || 1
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

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleViewCustomer = (customer) => {
    router.push(`/dashboard/customers/${customer.code}`);
  };

  const handleAddCustomer = () => {
    router.push('/dashboard/customers/add');
  };

  const handleFilter = () => {
    fetchCustomers();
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
      header: 'Province',
      accessor: 'province'
    },
    {
      header: 'City',
      accessor: 'city'
    },
    {
      header: 'Address',
      accessor: 'address'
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">All Customers</h1>
          <Button onClick={handleAddCustomer} variant="primary">
            Add Customer
          </Button>
        </div>
        
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Province Code</label>
              <input
                type="text"
                name="provinceCode"
                value={filters.provinceCode}
                onChange={handleFilterChange}
                placeholder="Province code"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City Code</label>
              <input
                type="text"
                name="cityCode"
                value={filters.cityCode}
                onChange={handleFilterChange}
                placeholder="City code"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleFilter} variant="primary" className="w-full">
                Filter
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