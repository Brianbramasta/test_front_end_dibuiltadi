// src/app/dashboard/customers/add/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAlert } from '@/contexts/AlertContext';
import { useRouter } from 'next/navigation';
import { customerService } from '@/services/customerService';
import { provinceService } from '@/services/provinceService';
import { cityService } from '@/services/cityService';
import Card from '@/components/Card';
import Form from '@/components/Form';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function AddCustomerPage() {
  const { accessToken } = useAuth();
  const router = useRouter();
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
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetchProvinces();
    fetchCities();
  }, [accessToken]);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log('name',name)
    if(name=='name'){
        setFormData(prev => ({
        ...prev,
        [name]: value.toUpperCase()
        }));
    }else{
        setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    }
  
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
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
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    showLoading();
    
    try {
      await customerService.createCustomer(accessToken, formData);
      showAlert('Customer created successfully', 'success');
      // Redirect to customers list after successful creation
      router.push('/dashboard/customers');
    } catch (error) {
      console.error('Failed to create customer:', error);
      showAlert(error.message || 'Failed to create customer', 'error');
      setErrors({ general: error.message || 'Failed to create customer' });
    } finally {
      setIsSubmitting(false);
      hideLoading();
    }
  };

  const handleCancel = () => {
    router.push('/dashboard/customers');
  };

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Add Customer</h1>
        
        <Card>
          <Form onSubmit={handleSubmit}>
            {errors.general && (
              <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
                {errors.general}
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
                  value={formData.name.toUpperCase()}
                  onChange={handleChange}
                  error={errors.name}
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
                  error={errors.identityNo}
                />
                
                <Input
                  label="NPWP"
                  id="npwp"
                  name="npwp"
                  type="text"
                  placeholder="Enter NPWP"
                  value={formData.npwp}
                  onChange={handleChange}
                  error={errors.npwp}
                />
                
                <Input
                  label="Email"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                
                <Input
                  label="Phone"
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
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
                  error={errors.mobile_phone}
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
                  {errors.provinceCode && (
                    <p className="mt-1 text-sm text-red-600">{errors.provinceCode}</p>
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
                  {errors.cityCode && (
                    <p className="mt-1 text-sm text-red-600">{errors.cityCode}</p>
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
                  error={errors.address}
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
                {isSubmitting ? 'Creating...' : 'Create Customer'}
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}