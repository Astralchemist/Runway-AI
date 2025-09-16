import React from 'react';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'button' | 'avatar' | 'table';
  count?: number;
  className?: string;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ 
  variant = 'text', 
  count = 1,
  className = '' 
}) => {
  const renderSkeleton = () => {
    switch (variant) {
      case 'card':
        return (
          <div className={`bg-white border border-slate-200 rounded-xl p-6 shadow-sm ${className}`}>
            <div className="animate-pulse">
              <div className="w-16 h-16 bg-slate-200 rounded-lg mb-4"></div>
              <div className="h-6 bg-slate-200 rounded mb-2"></div>
              <div className="h-4 bg-slate-200 rounded mb-2 w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            </div>
          </div>
        );
      
      case 'button':
        return (
          <div className={`h-12 bg-slate-200 rounded-lg animate-pulse ${className}`}></div>
        );
      
      case 'avatar':
        return (
          <div className={`w-12 h-12 bg-slate-200 rounded-full animate-pulse ${className}`}></div>
        );
      
      case 'table':
        return (
          <div className={`space-y-3 ${className}`}>
            <div className="grid grid-cols-4 gap-4">
              <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
              <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
            </div>
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4">
                <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
                <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
                <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
                <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        );
      
      default: // text
        return (
          <div className={`space-y-2 ${className}`}>
            <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
            <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded animate-pulse w-1/2"></div>
          </div>
        );
    }
  };

  return (
    <>
      {Array(count).fill(0).map((_, index) => (
        <div key={index}>
          {renderSkeleton()}
        </div>
      ))}
    </>
  );
};

export default SkeletonLoader;