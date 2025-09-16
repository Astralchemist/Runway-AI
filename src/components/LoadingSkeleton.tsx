import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
  height?: 'sm' | 'md' | 'lg';
  showShimmer?: boolean;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ 
  className = '', 
  lines = 3, 
  height = 'md',
  showShimmer = true 
}) => {
  const heightClasses = {
    sm: 'h-3',
    md: 'h-4', 
    lg: 'h-5'
  };

  const shimmerClass = showShimmer ? 'skeleton-shimmer' : '';

  return (
    <div className={`animate-pulse space-y-mobile-sm sm:space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div 
          key={index}
          className={`
            ${heightClasses[height]} bg-gray-200 rounded relative overflow-hidden ${shimmerClass}
            ${index === 0 ? 'w-3/4' : index === lines - 1 ? 'w-1/2' : 'w-full'}
          `}
        />
      ))}
    </div>
  );
};

// Enhanced Card Skeleton with shimmer effect
export const CardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`bg-white rounded-xl p-mobile-md sm:p-6 shadow-card border border-gray-100 ${className}`}>
      <div className="flex items-start justify-between mb-mobile-md sm:mb-4">
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-24 skeleton-shimmer relative overflow-hidden"></div>
          <div className="h-3 bg-gray-200 rounded w-16 skeleton-shimmer relative overflow-hidden"></div>
        </div>
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-lg skeleton-shimmer relative overflow-hidden ml-mobile-md"></div>
      </div>
      
      <div className="space-y-mobile-sm sm:space-y-3">
        <div className="h-6 sm:h-8 bg-gray-200 rounded w-32 skeleton-shimmer relative overflow-hidden"></div>
        <div className="h-4 bg-gray-200 rounded w-20 skeleton-shimmer relative overflow-hidden"></div>
      </div>
    </div>
  );
};

// Table Row Skeleton
export const TableRowSkeleton: React.FC<{ columns?: number; className?: string }> = ({ 
  columns = 5, 
  className = '' 
}) => {
  return (
    <tr className={`border-b border-gray-100 ${className}`}>
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className="px-4 py-3">
          <div className={`h-4 bg-gray-200 rounded skeleton-shimmer relative overflow-hidden ${
            index === 0 ? 'w-12' : index === 1 ? 'w-20' : 'w-16'
          }`} />
        </td>
      ))}
    </tr>
  );
};

// Chart Skeleton
export const ChartSkeleton: React.FC<{ className?: string; height?: number }> = ({ 
  className = '',
  height = 320
}) => {
  return (
    <div className={`bg-white rounded-xl p-mobile-md sm:p-6 border border-gray-100 ${className}`}>
      <div className="space-y-mobile-md sm:space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-5 bg-gray-200 rounded w-32 skeleton-shimmer relative overflow-hidden"></div>
            <div className="h-3 bg-gray-200 rounded w-24 skeleton-shimmer relative overflow-hidden"></div>
          </div>
          <div className="flex space-x-2">
            <div className="h-4 bg-gray-200 rounded-full w-12 skeleton-shimmer relative overflow-hidden"></div>
            <div className="h-4 bg-gray-200 rounded-full w-16 skeleton-shimmer relative overflow-hidden"></div>
          </div>
        </div>
        
        <div 
          className="bg-gray-100 rounded-lg relative overflow-hidden skeleton-shimmer"
          style={{ height: `${height}px` }}
        >
          {/* Mock chart bars */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            {Array.from({ length: 6 }).map((_, index) => (
              <div 
                key={index}
                className="bg-gray-200 rounded-t w-8 skeleton-shimmer relative overflow-hidden"
                style={{ height: `${Math.random() * 120 + 40}px` }}
              />
            ))}
          </div>
        </div>
        
        <div className="flex justify-center space-x-mobile-md sm:space-x-4">
          <div className="h-3 bg-gray-200 rounded w-16 skeleton-shimmer relative overflow-hidden"></div>
          <div className="h-3 bg-gray-200 rounded w-20 skeleton-shimmer relative overflow-hidden"></div>
          <div className="h-3 bg-gray-200 rounded w-14 skeleton-shimmer relative overflow-hidden"></div>
        </div>
      </div>
    </div>
  );
};

// Navigation Skeleton
export const NavSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <nav className={`bg-white shadow-sm border-b border-gray-200 ${className}`}>
      <div className="max-w-7xl mx-auto px-mobile-md sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="h-8 bg-gray-200 rounded w-32 skeleton-shimmer relative overflow-hidden"></div>
          
          <div className="hidden md:flex items-center space-x-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-4 bg-gray-200 rounded w-20 skeleton-shimmer relative overflow-hidden"></div>
            ))}
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full skeleton-shimmer relative overflow-hidden"></div>
            <div className="hidden sm:block h-4 bg-gray-200 rounded w-16 skeleton-shimmer relative overflow-hidden"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// List Item Skeleton
export const ListItemSkeleton: React.FC<{ className?: string; showAvatar?: boolean }> = ({ 
  className = '',
  showAvatar = true 
}) => {
  return (
    <div className={`flex items-center space-x-mobile-md sm:space-x-4 p-mobile-md sm:p-4 ${className}`}>
      {showAvatar && (
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full skeleton-shimmer relative overflow-hidden flex-shrink-0"></div>
      )}
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4 skeleton-shimmer relative overflow-hidden"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 skeleton-shimmer relative overflow-hidden"></div>
      </div>
      <div className="h-4 bg-gray-200 rounded w-16 skeleton-shimmer relative overflow-hidden"></div>
    </div>
  );
};

export default LoadingSkeleton;