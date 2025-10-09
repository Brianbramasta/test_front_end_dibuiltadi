// src/components/ProtectedRoute.js
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Add check for token existence
    const token = localStorage.getItem('accessToken');
    if (!loading && !isAuthenticated && !token) {
      setTimeout(() => {
        router.push('/login');
      }, 100);
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Allow render if token exists even if not yet authenticated
  const token = localStorage.getItem('accessToken');
  if (!isAuthenticated && !token) {
    return null;
  }

  return children;
}