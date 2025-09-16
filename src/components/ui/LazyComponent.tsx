import React, { Suspense } from 'react';
import LoadingSpinner from '../LoadingSpinner';

interface LazyComponentProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  minHeight?: string;
}

const LazyComponent: React.FC<LazyComponentProps> = ({ 
  children, 
  fallback,
  minHeight = '200px'
}) => {
  const defaultFallback = (
    <div 
      className="flex items-center justify-center p-8"
      style={{ minHeight }}
    >
      <LoadingSpinner size="lg" />
    </div>
  );

  return (
    <Suspense fallback={fallback || defaultFallback}>
      {children}
    </Suspense>
  );
};

export default LazyComponent;