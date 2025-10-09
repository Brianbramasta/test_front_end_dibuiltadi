// src/app/dashboard/customers/[code]/page.js
'use client';

import React from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function CustomerDetailPage({ params }) {
  const { accessToken } = useAuth();
  const router = useRouter();
  const param = React.use(params);
  const code = param.code;
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (code) {
      fetchCustomer();
    }
  }, [accessToken, code]);

  const fetchCustomer = async () => {
    if (!accessToken || !code) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await customerService.getCustomerDetail(accessToken, code);
      // Check for success response code
      if (response.responseCode === "20000") {
        setCustomer(response);
      } else {
        setError(response.responseMessage || 'Failed to fetch customer');
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch customer');
      console.error('Error fetching customer:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    router.push(`/dashboard/customers/${code}/edit`);
  };

  const handleBack = () => {
    router.push('/dashboard/customers');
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
            Back to Customers
          </Button>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="bg-yellow-50 text-yellow-500 p-3 rounded mb-4">
            Customer not found
          </div>
          <Button onClick={handleBack} variant="secondary">
            Back to Customers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Customer Details</h1>
          <Button onClick={handleEdit} variant="primary">
            Edit Customer
          </Button>
        </div>
        
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h2>
              
              <div className="space-y-4">
                {/* Basic Info */}
                <div>
                  <label className="block text-sm font-medium text-gray-500">Code</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.code || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Name</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.name || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Type</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.type || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Company Type</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.companyType || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Area</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.area || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Province</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {customer.province?.name ? `${customer.province.name} (${customer.province.code})` : 'N/A'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">City</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {customer.city?.name ? `${customer.city.name} (${customer.city.code})` : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Address</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.address || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.phone || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500">Mobile Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.mobilePhone || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.email || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500">Identity No</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.identityNo || 'N/A'}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500">NPWP</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.npwp || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Group</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {customer.group?.name ? `${customer.group.name} (${customer.group.code})` : 'N/A'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Status</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.status || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Target</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.target || '0'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Achievement</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.achievement || '0'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Percentage</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.percentage || '0'}%</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Created At</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.createdAt || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-end space-x-4">
            <Button onClick={handleBack} variant="secondary">
              Back to Customers
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}