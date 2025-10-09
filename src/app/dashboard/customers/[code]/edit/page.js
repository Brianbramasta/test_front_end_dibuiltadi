// src/app/dashboard/customers/[code]/edit/page.js
'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import { provinceService } from '@/services/provinceService';
import { cityService } from '@/services/cityService';
import Card from '@/components/Card';
import Form from '@/components/Form';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAlert } from '@/contexts/AlertContext';


export default function EditCustomerPage({ params }) {
  const { accessToken } = useAuth();
  const router = useRouter();
  const param = React.use(params);
  const code = param.code;
  const [customer, setCustomer] = useState(null);
  const { showAlert, showLoading, hideLoading } = useAlert();

  const [formData, setFormData] = useState({
    name: '',
    identityNo: '',
    npwp: '',
    email: '',
    phone: '',
    mobile_phone: '',
    provinceCode: '',
    cityCode: '',
    address: '',
    companyType: 'person'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetchProvinces();
    fetchCities();
    fetchCustomer();
  }, [accessToken, code]);

  const fetchProvinces = async () => {
    if (!accessToken) return;
    
    try {
      const response = await provinceService.getAllProvinces(accessToken);
      setProvinces(response.data || []);
    } catch (err) {
      console.error('Error fetching provinces:', err);
    }
  };

  const fetchCities = async () => {
    if (!accessToken) return;
    
    try {
      const response = await cityService.getAllCities(accessToken);
      setCities(response.data || []);
    } catch (err) {
      console.error('Error fetching cities:', err);
    }
  };

  const fetchCustomer = async () => {
    if (!accessToken || !code) return;
    
    try {
      const response = await customerService.getCustomerDetail(accessToken, code);
      const customerData = response.data || response;
      setCustomer(customerData);
      
      // Populate form with customer data
      setFormData({
        name: customerData.name || '',
        identityNo: customerData.identityNo || '',
        npwp: customerData.npwp || '',
        email: customerData.email || '',
        phone: customerData.phone || '',
        mobile_phone: customerData.mobile_phone || '',
        provinceCode: customerData.provinceCode || '',
        cityCode: customerData.cityCode || '',
        address: customerData.address || '',
        companyType: customerData.companyType || 'person'
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch customer');
      showAlert(err.message, 'error');
      console.error('Error fetching customer:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      await customerService.updateCustomer(accessToken, code, formData);
      showAlert('Customer updated successfully', 'success');
      // Redirect to customer detail page after successful update
      router.push(`/dashboard/customers/${code}`);
    } catch (error) {
      console.error('Failed to update customer:', error);
      setFormErrors({ general: error.message || 'Failed to update customer' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push(`/dashboard/customers/${code}`);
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
          <Button onClick={handleCancel} variant="secondary">
            Back to Customer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Customer</h1>
        
        <Card>
          <Form onSubmit={handleSubmit}>
            {formErrors.general && (
              <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
                {formErrors.general}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input
                  label="Name"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter customer name"
                  value={formData.name}
                  onChange={handleChange}
                  error={formErrors.name}
                  required
                />
                
                <Input
                  label="Identity No"
                  id="identityNo"
                  name="identityNo"
                  type="text"
                  placeholder="Enter identity number"
                  value={formData.identityNo}
                  onChange={handleChange}
                  error={formErrors.identityNo}
                />
                
                <Input
                  label="NPWP"
                  id="npwp"
                  name="npwp"
                  type="text"
                  placeholder="Enter NPWP"
                  value={formData.npwp}
                  onChange={handleChange}
                  error={formErrors.npwp}
                />
                
                <Input
                  label="Email"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  error={formErrors.email}
                />
                
                <Input
                  label="Phone"
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  error={formErrors.phone}
                />
              </div>
              
              <div>
                <Input
                  label="Mobile Phone"
                  id="mobile_phone"
                  name="mobile_phone"
                  type="tel"
                  placeholder="Enter mobile phone number"
                  value={formData.mobile_phone}
                  onChange={handleChange}
                  error={formErrors.mobile_phone}
                />
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Province
                  </label>
                  <select
                    id="provinceCode"
                    name="provinceCode"
                    value={formData.provinceCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Province</option>
                    {provinces.map((province) => (
                      <option key={province.code} value={province.code}>
                        {province.name}
                      </option>
                    ))}
                  </select>
                  {formErrors.provinceCode && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.provinceCode}</p>
                  )}
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <select
                    id="cityCode"
                    name="cityCode"
                    value={formData.cityCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city.code} value={city.code}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                  {formErrors.cityCode && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.cityCode}</p>
                  )}
                </div>
                
                <Input
                  label="Address"
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Enter address"
                  value={formData.address}
                  onChange={handleChange}
                  error={formErrors.address}
                  required
                />
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Type
                  </label>
                  <select
                    id="companyType"
                    name="companyType"
                    value={formData.companyType}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="person">Person</option>
                    <option value="company">Company</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-4">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : 'Update Customer'}
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}