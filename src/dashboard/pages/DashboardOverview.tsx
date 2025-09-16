import { useState, useEffect } from 'react';
import MetricCard from '../../components/MetricCard';

interface MetricData {
  currentCash: number;
  monthlyBurn: number;
  runwayMonths: number;
  cashChange: number;
  burnChange: number;
  runwayChange: number;
}

const DashboardOverview = () => {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<MetricData>({
    currentCash: 847291,
    monthlyBurn: 89500,
    runwayMonths: 9.5,
    cashChange: 12.3,
    burnChange: -8.1,
    runwayChange: 15.7,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Sample trend data for sparklines
  const cashTrend = [820000, 835000, 847291, 855000, 870000];
  const burnTrend = [95000, 92000, 89500, 88000, 85000];
  const runwayTrend = [8.2, 8.8, 9.5, 10.1, 10.8];

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-lg px-4 py-2 border shadow-sm">
              <div className="text-sm text-gray-600">Last updated</div>
              <div className="text-sm font-semibold text-gray-900">2 minutes ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Current Cash"
            value={formatCurrency(metrics.currentCash)}
            change={{
              value: metrics.cashChange,
              isPositive: metrics.cashChange > 0,
              label: "vs last month"
            }}
            icon="💰"
            status="good"
            loading={loading}
            variant="glass"
            trend={cashTrend}
          />
          <MetricCard
            title="Monthly Burn"
            value={formatCurrency(metrics.monthlyBurn)}
            change={{
              value: Math.abs(metrics.burnChange),
              isPositive: metrics.burnChange > 0,
              label: "vs last month"
            }}
            icon="🔥"
            status={metrics.burnChange > 0 ? "warning" : "good"}
            loading={loading}
            variant="glass"
            trend={burnTrend}
          />
          <MetricCard
            title="Runway"
            value={`${metrics.runwayMonths} months`}
            change={{
              value: metrics.runwayChange,
              isPositive: metrics.runwayChange > 0,
              label: "vs last month"
            }}
            icon="🚀"
            status={metrics.runwayMonths > 12 ? "good" : metrics.runwayMonths > 6 ? "warning" : "danger"}
            loading={loading}
            variant="glass"
            trend={runwayTrend}
          />
        </div>
      </div>

      {/* Analytics Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Financial Analytics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-500">Live</span>
              </div>
            </div>
            {loading ? (
              <div className="animate-pulse">
                <div className="h-64 bg-gray-200 rounded-lg"></div>
              </div>
            ) : (
              <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-4">📈</div>
                  <p className="text-gray-600 font-medium">Interactive chart visualization</p>
                  <p className="text-sm text-gray-500 mt-1">+24.5% growth this month</p>
                </div>
              </div>
            )}
          </div>

          {/* Expenses Breakdown */}
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Expense Breakdown</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View Details
              </button>
            </div>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse flex items-center space-x-4">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-gray-300 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  { name: 'Payroll', amount: 45000, percentage: 51, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-500' },
                  { name: 'Marketing', amount: 18000, percentage: 20, color: 'from-emerald-500 to-emerald-600', bgColor: 'bg-emerald-500' },
                  { name: 'Operations', amount: 12000, percentage: 14, color: 'from-amber-500 to-amber-600', bgColor: 'bg-amber-500' },
                  { name: 'Technology', amount: 8000, percentage: 9, color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-500' },
                  { name: 'Other', amount: 5000, percentage: 6, color: 'from-gray-400 to-gray-500', bgColor: 'bg-gray-400' },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${item.bgColor}`}></div>
                        <span className="text-sm font-medium text-gray-900">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">{formatCurrency(item.amount)}</div>
                        <div className="text-xs text-gray-500">{item.percentage}%</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {[
                { action: 'New transaction processed', time: '2 minutes ago', icon: '💳', status: 'success' },
                { action: 'Monthly report generated', time: '1 hour ago', icon: '📊', status: 'info' },
                { action: 'User John Doe registered', time: '3 hours ago', icon: '👤', status: 'info' },
                { action: 'System backup completed', time: '6 hours ago', icon: '💾', status: 'success' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-lg ${
                    activity.status === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;