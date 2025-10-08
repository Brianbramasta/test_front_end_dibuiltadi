// src/app/dashboard/profile/update-password/page.js
'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Form from '@/components/Form';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function UpdatePasswordPage() {
  const { updatePassword, isAuthenticated } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    newPasswordConfirmation: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear success message
    if (message) {
      setMessage('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    
    if (formData.newPassword !== formData.newPasswordConfirmation) {
      newErrors.newPasswordConfirmation = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const { currentPassword, newPassword, newPasswordConfirmation } = formData;
      const passwordData = { currentPassword, newPassword, newPasswordConfirmation };
      
      const result = await updatePassword(passwordData);
      
      if (result.success) {
        setMessage('Password updated successfully');
        setFormData({
          currentPassword: '',
          newPassword: '',
          newPasswordConfirmation: '',
        });
      } else {
        setErrors({ general: result.error || 'Failed to update password' });
      }
    } catch (error) {
      console.error('Password update failed:', error);
      setErrors({ general: 'Failed to update password' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Update Password</h1>
        
        <Card className="max-w-2xl">
          <Form onSubmit={handleSubmit}>
            {errors.general && (
              <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
                {errors.general}
              </div>
            )}
            
            {message && (
              <div className="bg-green-50 text-green-500 p-3 rounded mb-4">
                {message}
              </div>
            )}
            
            <Input
              label="Current Password"
              id="currentPassword"
              name="currentPassword"
              type="password"
              placeholder="Enter your current password"
              value={formData.currentPassword}
              onChange={handleChange}
              error={errors.currentPassword}
              required
            />
            
            <Input
              label="New Password"
              id="newPassword"
              name="newPassword"
              type="password"
              placeholder="Enter your new password"
              value={formData.newPassword}
              onChange={handleChange}
              error={errors.newPassword}
              required
            />
            
            <Input
              label="Confirm New Password"
              id="newPasswordConfirmation"
              name="newPasswordConfirmation"
              type="password"
              placeholder="Confirm your new password"
              value={formData.newPasswordConfirmation}
              onChange={handleChange}
              error={errors.newPasswordConfirmation}
              required
            />
            
            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.push('/dashboard/profile')}
              >
                Cancel
              </Button>
              
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating...' : 'Update Password'}
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
}