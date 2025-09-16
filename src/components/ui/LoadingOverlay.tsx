import React from 'react';
import { createPortal } from 'react-dom';

export interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'modal' | 'inline';
  className?: string;
  spinnerColor?: 'primary' | 'white' | 'gray';
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  isVisible,
  message = 'Loading...',
  size = 'md',
  variant = 'full',
  className = '',
  spinnerColor = 'primary'
}) => {
  const spinnerSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const spinnerColors = {
    primary: 'text-primary-600',
    white: 'text-white',
    gray: 'text-gray-600'
  };

  const Spinner = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <svg 
          className={`${spinnerSizes[size]} ${spinnerColors[spinnerColor]} animate-spin`} 
          fill="none" 
          viewBox="0 0 24 24"
        >
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        
        {/* Pulsing ring effect */}
        <div className={`
          absolute inset-0 rounded-full border-2 border-current opacity-20
          animate-ping ${spinnerColors[spinnerColor]}
        `} />
      </div>
      
      {message && (
        <p className={`
          text-sm font-medium
          ${spinnerColor === 'white' ? 'text-white' : 'text-gray-700'}
        `}>
          {message}
        </p>
      )}
    </div>
  );

  if (!isVisible) return null;

  // Full-screen overlay
  if (variant === 'full') {
    return createPortal(
      <div className={`
        fixed inset-0 z-modal flex items-center justify-center
        bg-white bg-opacity-90 backdrop-blur-sm
        transition-opacity duration-300
        ${className}
      `}>
        <Spinner />
      </div>,
      document.body
    );
  }

  // Modal-style overlay (with backdrop)
  if (variant === 'modal') {
    return createPortal(
      <div className={`
        fixed inset-0 z-modal flex items-center justify-center
        bg-black bg-opacity-50 backdrop-blur-sm
        transition-opacity duration-300
        ${className}
      `}>
        <div className="bg-white rounded-xl p-8 shadow-modal">
          <Spinner />
        </div>
      </div>,
      document.body
    );
  }

  // Inline overlay (for specific containers)
  return (
    <div className={`
      absolute inset-0 flex items-center justify-center
      bg-white bg-opacity-90 backdrop-blur-sm
      transition-opacity duration-300 z-10
      ${className}
    `}>
      <Spinner />
    </div>
  );
};

export default LoadingOverlay;