import React from 'react';

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  loading?: boolean;
  className?: string;
  actions?: React.ReactNode;
}

const ChartSkeleton: React.FC = () => (
  <div className="h-60 sm:h-80 flex flex-col space-y-mobile-md sm:space-y-4 p-mobile-sm sm:p-4">
    <div className="animate-pulse">
      <div className="h-3 sm:h-4 bg-gray-200 rounded w-1/2 sm:w-1/3 mb-2"></div>
      <div className="h-2 sm:h-3 bg-gray-200 rounded w-1/3 sm:w-1/4"></div>
    </div>
    <div className="flex-1 animate-pulse">
      <div className="h-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-shimmer"></div>
      </div>
    </div>
    <div className="flex justify-center space-x-mobile-sm sm:space-x-4 animate-pulse">
      <div className="h-2 sm:h-3 bg-gray-200 rounded w-12 sm:w-16"></div>
      <div className="h-2 sm:h-3 bg-gray-200 rounded w-12 sm:w-16"></div>
      <div className="h-2 sm:h-3 bg-gray-200 rounded w-12 sm:w-16"></div>
    </div>
  </div>
);

const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  subtitle,
  children,
  loading = false,
  className = '',
  actions
}) => {
  return (
    <div className={`bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 border border-gray-100 overflow-hidden ${className}`}>
      <div className="p-mobile-md sm:p-6 pb-mobile-sm sm:pb-4 border-b border-gray-50">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-mobile-lg sm:text-lg font-semibold text-gray-900 mb-1 truncate">{title}</h3>
            {subtitle && (
              <p className="text-mobile-sm sm:text-sm text-gray-500 line-clamp-2">{subtitle}</p>
            )}
          </div>
          {actions && (
            <div className="flex items-center space-x-1 sm:space-x-2 ml-mobile-sm flex-shrink-0">
              {actions}
            </div>
          )}
        </div>
      </div>
      
      <div className="p-mobile-md sm:p-6 pt-mobile-sm sm:pt-4 overflow-hidden">
        {loading ? <ChartSkeleton /> : (
          <div className="w-full overflow-x-auto">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartContainer;