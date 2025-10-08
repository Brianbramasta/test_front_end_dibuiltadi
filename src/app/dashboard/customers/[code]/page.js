// src/app/dashboard/customers/[code]/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default function CustomerDetailPage({ params }) {
  const { accessToken } = useAuth();
  const router = useRouter();
  const { code } = params;
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomer();
  }, [accessToken, code]);

  const fetchCustomer = async () => {
    if (!accessToken || !code) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await customerService.getCustomerDetail(accessToken, code);
      // Handle the correct response structure
      setCustomer(response.data || response);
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
                <div>
                  <label className="block text-sm font-medium text-gray-500">Code</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.code || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Name</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.name || 'N/A'}</p>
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
                  <label className="block text-sm font-medium text-gray-500">Company Type</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.companyType || 'N/A'}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.email || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.phone || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Mobile Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.mobile_phone || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Address</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.address || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">Province Code</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.provinceCode || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500">City Code</label>
                  <p className="mt-1 text-sm text-gray-900">{customer.cityCode || 'N/A'}</p>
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