// src/app/dashboard/profile/layout.js
import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function ProfileLayout({ children }) {
  return (
    <ProtectedRoute>
      {children}
    </ProtectedRoute>
  );
}