import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive?: boolean;
    label?: string;
  };
  icon: React.ReactNode;
  status?: 'good' | 'warning' | 'danger' | 'neutral';
  loading?: boolean;
  className?: string;
  variant?: 'default' | 'glass' | 'gradient';
  trend?: number[];
}

const getStatusColor = (status?: 'good' | 'warning' | 'danger' | 'neutral', variant?: string) => {
  if (variant === 'glass') {
    switch (status) {
      case 'good':
        return 'text-emerald-600 bg-emerald-500/10 backdrop-blur-sm border-emerald-200/20';
      case 'warning':
        return 'text-amber-600 bg-amber-500/10 backdrop-blur-sm border-amber-200/20';
      case 'danger':
        return 'text-rose-600 bg-rose-500/10 backdrop-blur-sm border-rose-200/20';
      default:
        return 'text-blue-600 bg-blue-500/10 backdrop-blur-sm border-blue-200/20';
    }
  }
  
  switch (status) {
    case 'good':
      return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    case 'warning':
      return 'text-amber-600 bg-amber-50 border-amber-100';
    case 'danger':
      return 'text-rose-600 bg-rose-50 border-rose-100';
    default:
      return 'text-blue-600 bg-blue-50 border-blue-100';
  }
};

const getChangeColor = (isPositive: boolean, metric: 'cash' | 'burn' | 'runway') => {
  if (metric === 'burn') {
    return isPositive ? 'text-rose-600 bg-rose-50' : 'text-emerald-600 bg-emerald-50';
  }
  return isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50';
};

const MiniSparkline = ({ data }: { data: number[] }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = range === 0 ? 50 : ((max - value) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-16 h-8 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-60"
        />
      </svg>
    </div>
  );
};

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  status = 'neutral',
  loading = false,
  className = '',
  variant = 'default',
  trend
}) => {
  const getCardClasses = () => {
    const baseClasses = "relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 group cursor-pointer";
    
    switch (variant) {
      case 'glass':
        return `${baseClasses} bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-white/80 ${className}`;
      case 'gradient':
        return `${baseClasses} bg-gradient-to-br from-white via-white to-gray-50 border border-gray-100 rounded-2xl shadow-lg hover:shadow-xl ${className}`;
      default:
        return `${baseClasses} bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg ${className}`;
    }
  };

  if (loading) {
    return (
      <div className={getCardClasses()}>
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded-lg w-24 animate-pulse"></div>
              <div className="h-2 bg-gray-100 rounded-lg w-16 animate-pulse"></div>
            </div>
            <div className="w-12 h-12 bg-gray-200 rounded-xl animate-pulse"></div>
          </div>
          
          <div className="space-y-3">
            <div className="h-8 bg-gray-200 rounded-lg w-32 animate-pulse"></div>
            <div className="flex items-center space-x-2">
              <div className="h-6 bg-gray-100 rounded-full w-16 animate-pulse"></div>
              <div className="h-4 bg-gray-100 rounded w-12 animate-pulse"></div>
            </div>
          </div>
        </div>
        
        {/* Animated background shimmer */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -translate-x-full animate-shimmer"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={getCardClasses()}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 mb-1 tracking-wide uppercase">{title}</h3>
            {trend && <MiniSparkline data={trend} />}
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 border ${getStatusColor(status, variant)} group-hover:scale-110 group-hover:rotate-3`}>
            <div className="text-lg">
              {icon}
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <p className="text-3xl font-bold text-gray-900 tracking-tight leading-none">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          
          {change && (
            <div className="flex items-center space-x-3">
              <div className={`flex items-center px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                title.toLowerCase().includes('burn') 
                  ? getChangeColor(change.isPositive || false, 'burn')
                  : title.toLowerCase().includes('cash')
                  ? getChangeColor(change.isPositive || false, 'cash')
                  : getChangeColor(change.isPositive || false, 'runway')
              }`}>
                <svg 
                  className={`w-3 h-3 mr-1 transition-transform duration-300 ${
                    change.isPositive ? 'rotate-0' : 'rotate-180'
                  }`} 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" 
                    clipRule="evenodd" 
                  />
                </svg>
                {Math.abs(change.value)}%
              </div>
              {change.label && (
                <span className="text-xs text-gray-500 font-medium">{change.label}</span>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
      
      {/* Interactive glow effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10"></div>
    </div>
  );
};

export default MetricCard;