// src/components/LogoutButton.js
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/Button';

const LogoutButton = ({ variant = 'outline', size = 'md', className = '' }) => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      // Optional: Call the logout API endpoint
      // await authService.logout();
      logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <Button
      onClick={handleLogout}
      variant={variant}
      size={size}
      className={className}
    >
      Logout
    </Button>
  );
};

export default LogoutButton;