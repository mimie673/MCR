'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Bar,
  BarChart
} from 'recharts';

const formatMWK = (value: number) => {
  return `MK ${value.toLocaleString()}`;
};

const PerformanceChart = ({ data }: { data: any[] }) => {
  if (!data || data.length === 0) {
    return <div className="text-center py-10 text-gray-500">No data available</div>;
  }

  // Calculate summary values
  const totalRevenue = data.reduce((sum, day) => sum + (day.revenue || 0), 0);
  const totalExpenses = data.reduce((sum, day) => sum + (day.expenses || 0), 0);
  const totalProfit = totalRevenue - totalExpenses;
  const totalRentals = data.reduce((sum, day) => sum + (day.rentals || 0), 0);

  // Get current month name
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="w-full mt-8">
      <h2 className="text-2xl font-bold mb-6">Monthly Performance - {currentMonth}</h2>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Total Revenue</p>
          <p className="text-xl font-bold mt-1">{formatMWK(totalRevenue)}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Total Expenses</p>
          <p className="text-xl font-bold mt-1 text-red-600">{formatMWK(totalExpenses)}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Net Profit</p>
          <p className="text-xl font-bold mt-1 text-green-600">{formatMWK(totalProfit)}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm font-medium text-gray-500">Total Rentals</p>
          <p className="text-2xl font-bold mt-1">{totalRentals}</p>
        </div>
      </div>

      {/* Revenue & Expenses Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold mb-4">Daily Revenue & Expenses</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                tick={{ fill: '#6b7280' }}
                tickLine={false}
              />
              <YAxis 
                tickFormatter={(value: number) => `MK ${(value / 1000).toFixed(0)}K`}
                tick={{ fill: '#6b7280' }}
                tickLine={false}
              />
              <Tooltip 
                formatter={(value: any, name: string) => {
                  if (name !== 'rentals') {
                    return [formatMWK(Number(value)), name.charAt(0).toUpperCase() + name.slice(1)];
                  }
                  return [value, 'Number of Rentals'];
                }}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Legend />
              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#4f46e5"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Rentals Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4">Daily Rentals</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                tick={{ fill: '#6b7280' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#6b7280' }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Line
                type="monotone"
                dataKey="rentals"
                name="Number of Rentals"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;
