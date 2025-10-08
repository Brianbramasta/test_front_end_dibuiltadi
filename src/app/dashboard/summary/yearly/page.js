// src/app/dashboard/summary/yearly/page.js
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { summaryService } from '@/services/summaryService';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { format } from 'date-fns';

export default function YearlyTransactionsPage() {
  const { accessToken } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear().toString());

  useEffect(() => {
    fetchData();
  }, [accessToken]);

  const fetchData = async () => {
    if (!accessToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const params = {
        year
      };
      
      const response = await summaryService.getYearlyTransactions(accessToken, params);
      // Set the entire response instead of response.data
      setData(response);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
      console.error('Error fetching yearly transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Yearly Transactions</h1>
        
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="2000"
                max="2100"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleFilter} variant="primary">
                Filter
              </Button>
            </div>
          </div>
        </Card>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded mb-4">
            {error}
          </div>
        )}

        <Card>
          {data ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Current Year</h3>
                <p className="text-2xl font-bold text-blue-600">
                  {data.current?.year || 'N/A'}
                </p>
                <p className="text-lg text-gray-700 mt-2">
                  {data.current?.amount ? `Rp ${parseFloat(data.current.amount).toLocaleString()}` : 'Rp 0'}
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Previous Year</h3>
                <p className="text-2xl font-bold text-green-600">
                  {data.previous?.year || 'N/A'}
                </p>
                <p className="text-lg text-gray-700 mt-2">
                  {data.previous?.amount ? `Rp ${parseFloat(data.previous.amount).toLocaleString()}` : 'Rp 0'}
                </p>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Growth</h3>
                <p className="text-2xl font-bold text-purple-600">
                  <span className={parseFloat(data.percentage) >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {data.percentage ? `${parseFloat(data.percentage).toFixed(2)}%` : '0%'}
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No data available
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}