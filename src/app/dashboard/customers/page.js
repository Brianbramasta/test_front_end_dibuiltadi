// src/app/dashboard/customers/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/contexts/AlertContext';
import { validateDateRange } from '@/utils/dateValidation';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import { provinceService } from '@/services/provinceService';
import { cityService } from '@/services/cityService';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Table from '@/components/Table';
import Pagination from '@/components/Pagination';
import { format } from 'date-fns';

export default function CustomersPage() {
  const { accessToken } = useAuth();
  const router = useRouter();
  const { showAlert, showLoading, hideLoading } = useAlert();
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
    cityCode: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd')
  });
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetchProvinces();
    fetchCities();
  }, [accessToken]);

  useEffect(() => {
    fetchCustomers();
  }, [accessToken, pagination.page]);

  const fetchProvinces = async () => {
    if (!accessToken) return;
    
    try {
      const response = await provinceService.getAllProvinces(accessToken);
      setProvinces(response.items || []);
    } catch (err) {
      console.error('Error fetching provinces:', err);
    }
  };

  const fetchCities = async () => {
    if (!accessToken) return;
    
    try {
      const response = await cityService.getAllCities(accessToken);
      setCities(response.items || []);
    } catch (err) {
      console.error('Error fetching cities:', err);
    }
  };

  const fetchCustomers = async () => {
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
      const errorMessage = err.message || 'Failed to fetch customers';
      setError(errorMessage);
      showAlert(errorMessage, 'error');
      console.error('Error fetching customers:', err);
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
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Province</label>
              <select
                name="provinceCode"
                value={filters.provinceCode}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Provinces</option>
                {provinces.map((province) => (
                  <option key={province.code} value={province.code}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <select
                name="cityCode"
                value={filters.cityCode}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city.code} value={city.code}>
                    {city.name}
                  </option>
                ))}
              </select>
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
                
              <Button onClick={handleFilter} variant="primary" className="w-full">
                Filter
              </Button>
            </div>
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