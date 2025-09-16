import { useState, useEffect } from 'react';

interface CategoryData {
  name: string;
  amount: number;
}

const ReportsPage = () => {
  const [reportData, setReportData] = useState({
    totalTransactions: 0,
    totalAmount: 0,
    monthlyGrowth: 0,
    topCategories: [] as CategoryData[]
  });

  useEffect(() => {
    // Fetch report data here
    // For now using mock data
    setReportData({
      totalTransactions: 1247,
      totalAmount: 45672.89,
      monthlyGrowth: 12.5,
      topCategories: [
        { name: 'Food & Dining', amount: 12450 },
        { name: 'Transportation', amount: 8900 },
        { name: 'Shopping', amount: 7650 }
      ]
    });
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="mt-2 text-gray-600">View detailed insights about your transactions and spending patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Transactions</h3>
          <p className="text-2xl font-bold text-gray-900">{reportData.totalTransactions}</p>
          <p className="text-xs text-green-600">+15% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Total Amount</h3>
          <p className="text-2xl font-bold text-gray-900">${reportData.totalAmount.toLocaleString()}</p>
          <p className="text-xs text-green-600">+{reportData.monthlyGrowth}% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Average Transaction</h3>
          <p className="text-2xl font-bold text-gray-900">
            ${(reportData.totalAmount / reportData.totalTransactions).toFixed(2)}
          </p>
          <p className="text-xs text-blue-600">-2% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500">Active Categories</h3>
          <p className="text-2xl font-bold text-gray-900">{reportData.topCategories.length}</p>
          <p className="text-xs text-gray-600">Main spending areas</p>
        </div>
      </div>

      {/* Top Categories */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Top Spending Categories</h3>
        <div className="space-y-4">
          {reportData.topCategories.map((category, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-900">{category.name}</span>
              <span className="text-sm text-gray-600">${category.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Export Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Export PDF
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Export Excel
          </button>
          <button className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;