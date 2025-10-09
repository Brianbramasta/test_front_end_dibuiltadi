'use client';
import React, { createContext, useContext, useState } from 'react';
import FloatingAlert from '../components/FloatingAlert';

const AlertContext = createContext();

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};

export const AlertProvider = ({ children }) => {
  const [alert, setAlert] = useState({ show: false, message: '', type: 'success' });
  const [loading, setLoading] = useState(false);

  const showAlert = (message, type = 'success') => {
    setAlert({ show: true, message, type });
  };

  const hideAlert = () => {
    setAlert({ show: false, message: '', type: 'success' });
  };

  const showLoading = () => {
    setLoading(true);
  };

  const hideLoading = () => {
    setLoading(false);
  };

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert, showLoading, hideLoading }}>
      {children}
      {alert.show && (
        <FloatingAlert
          message={alert.message}
          type={alert.type}
          onClose={hideAlert}
        />
      )}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
        </div>
      )}
    </AlertContext.Provider>
  );
};

export default AlertContext;