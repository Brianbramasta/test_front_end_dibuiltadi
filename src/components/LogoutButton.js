// src/components/LogoutButton.js
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/Button';

const LogoutButton = ({ variant = 'outline', size = 'md', className = '', ...props }) => {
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

  // Handle dropdown variant specifically
  if (variant === 'dropdown') {
    return (
      <button
        onClick={handleLogout}
        className={className}
        {...props}
      >
        Logout
      </button>
    );
  }

  return (
    <Button
      onClick={handleLogout}
      variant={variant}
      size={size}
      className={className}
      {...props}
    >
      Logout
    </Button>
  );
};

export default LogoutButton;