// src/contexts/AuthContext.js
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessToken, setAccessToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in on initial load
    const token = localStorage.getItem('accessToken');
    if (token) {
      setAccessToken(token);
      fetchUserProfile(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const profile = await authService.getProfile(token);
      setUser(profile);
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      // If token is invalid, logout user
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      if (response.accessToken) {
        const token = response.accessToken;
        localStorage.setItem('accessToken', token);
        setAccessToken(token);
        await fetchUserProfile(token);
        return { success: true };
      } else {
        return { success: false, error: 'No access token received' };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setAccessToken(null);
    setUser(null);
    router.push('/login');
  };

  const updatePassword = async (passwordData) => {
    if (!accessToken) return { success: false, error: 'Not authenticated' };
    
    try {
      await authService.updatePassword(passwordData, accessToken);
      return { success: true };
    } catch (error) {
      console.error('Password update failed:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    accessToken,
    loading,
    login,
    logout,
    updatePassword,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};