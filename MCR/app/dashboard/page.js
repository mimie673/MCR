'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { FiDownload } from 'react-icons/fi';
import dynamic from 'next/dynamic';

// Dynamically import the PerformanceChart with SSR disabled to avoid window is not defined errors
const PerformanceChart = dynamic(
  () => import('@/app/components/PerformanceChart'),
  { ssr: false }
);

// Generate sample data for the current month
const generateMonthlyData = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dayOfWeek = new Date(currentYear, currentMonth, day).getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Base values
    let rentals = Math.floor(Math.random() * 8) + 3; // 3-10 rentals per day
    let revenuePerRental = Math.floor(Math.random() * 100000) + 50000; // MK 50,000 - 150,000 per rental
    let expenses = rentals * (Math.floor(Math.random() * 30000) + 20000); // MK 20,000 - 50,000 per rental
    
    // Adjust for weekends (higher demand)
    if (isWeekend) {
      rentals = Math.floor(rentals * 1.5);
      revenuePerRental = Math.floor(revenuePerRental * 1.2);
    }
    
    const revenue = rentals * revenuePerRental;
    const profit = revenue - expenses;
    
    return {
      day: day.toString(),
      revenue,
      rentals,
      expenses,
      profit
    };
  });
};

const formTypes = [
  { name: "Fuel Log", path: "/forms/fuel-log" },
  { name: "Maintenance Log", path: "/forms/maintenance-log" },
  { name: "Trip Sheet", path: "/forms/trip-sheet" },
  { name: "Handover/Return", path: "/forms/handover-return" },
];

export default function Dashboard() {
  const [timeRange] = useState('current-month');
  const monthlyData = useMemo(() => generateMonthlyData(), []);
  const [monthlyStats] = useState([
    { type: "Fuel Log", count: 12 },
    { type: "Maintenance Log", count: 5 },
    { type: "Trip Sheet", count: 8 },
    { type: "Handover/Return", count: 10 },
  ]);

  const handleReport = async () => {
    const jsPDF = (await import("jspdf")).default;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Monthly Forms Report", 10, 10);
    doc.setFontSize(12);
    monthlyStats.forEach((stat, i) => {
      doc.text(`${stat.type}: ${stat.count} submissions`, 10, 20 + i * 10);
    });
    doc.save(`monthly-report-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your monthly performance overview.</p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => {}}
            className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="current-month">Current Month</option>
            <option value="previous-month">Previous Month</option>
          </select>
          <button
            onClick={handleReport}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
          >
            <FiDownload size={16} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Form Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {monthlyStats.map((stat) => (
          <div key={stat.type} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
            <span className="text-lg font-semibold mb-1">{stat.type}</span>
            <span className="text-2xl font-bold text-blue-600 mb-1">{stat.count}</span>
            <span className="text-sm text-gray-500">submissions</span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {formTypes.map((form) => (
          <Link 
            key={form.path} 
            href={form.path} 
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            {form.name}
          </Link>
        ))}
      </div>

      {/* Performance Chart */}
      <PerformanceChart data={monthlyData} />
    </div>
  );
}
