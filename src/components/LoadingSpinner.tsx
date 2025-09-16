import React from 'react';

export interface LoadingSpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'white' | 'gray';
  className?: string;
  label?: string;
  showLabel?: boolean;
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'ring';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'primary',
  className = '',
  label = 'Loading...',
  showLabel = false,
  variant = 'spinner'
}) => {
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4', 
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-gray-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    white: 'text-white',
    gray: 'text-gray-400'
  };

  const labelSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  };

  const renderSpinner = () => {
    const baseClasses = `${sizeClasses[size]} ${colorClasses[color]}`;
    
    switch (variant) {
      case 'spinner':
        return (
          <svg 
            className={`${baseClasses} animate-spin`} 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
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
        );

      case 'dots':
        return (
          <div className={`flex space-x-1 ${baseClasses}`}>
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        );

      case 'pulse':
        return (
          <div className={`${baseClasses} animate-pulse`}>
            <div className="w-full h-full bg-current rounded-full opacity-75"></div>
          </div>
        );

      case 'bars':
        return (
          <div className={`flex items-end space-x-1 ${baseClasses}`}>
            <div className="w-1 bg-current rounded-full animate-pulse" style={{ height: '60%', animationDelay: '0ms' }}></div>
            <div className="w-1 bg-current rounded-full animate-pulse" style={{ height: '80%', animationDelay: '150ms' }}></div>
            <div className="w-1 bg-current rounded-full animate-pulse" style={{ height: '100%', animationDelay: '300ms' }}></div>
            <div className="w-1 bg-current rounded-full animate-pulse" style={{ height: '70%', animationDelay: '450ms' }}></div>
          </div>
        );

      case 'ring':
        return (
          <div className={`${baseClasses} animate-spin`}>
            <div className="w-full h-full border-2 border-current border-opacity-25 rounded-full">
              <div className="w-full h-full border-2 border-transparent border-t-current rounded-full animate-spin"></div>
            </div>
          </div>
        );

      default:
        return (
          <svg 
            className={`${baseClasses} animate-spin`} 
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
        );
    }
  };

  return (
    <div className={`flex flex-col items-center space-y-mobile-sm sm:space-y-2 ${className}`}>
      {renderSpinner()}
      {showLabel && (
        <span className={`${labelSizes[size]} ${colorClasses[color]} font-medium`}>
          {label}
        </span>
      )}
    </div>
  );
};

// Inline spinner for buttons and small spaces
export const InlineSpinner: React.FC<{
  size?: 'xs' | 'sm' | 'md';
  color?: 'primary' | 'white' | 'gray';
  className?: string;
}> = ({ size = 'sm', color = 'primary', className = '' }) => {
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5'
  };

  const colorClasses = {
    primary: 'text-primary-600',
    white: 'text-white',
    gray: 'text-gray-400'
  };

  return (
    <svg 
      className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin ${className}`}
      fill="none" 
      viewBox="0 0 24 24"
      aria-hidden="true"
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
  );
};

// Full page loading component
export const FullPageLoading: React.FC<{
  message?: string;
  showLogo?: boolean;
  className?: string;
}> = ({ 
  message = 'Loading...', 
  showLogo = true, 
  className = '' 
}) => {
  return (
    <div className={`
      fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm z-50
      flex flex-col items-center justify-center space-y-mobile-lg sm:space-y-8
      ${className}
    `}>
      {showLogo && (
        <div className="text-mobile-xl sm:text-3xl font-bold text-gray-900">
          RunwayAI
        </div>
      )}
      
      <div className="flex flex-col items-center space-y-mobile-md sm:space-y-4">
        <LoadingSpinner size="lg" variant="spinner" />
        <p className="text-mobile-base sm:text-lg text-gray-600 font-medium">
          {message}
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
};

// Progress spinner with percentage
export const ProgressSpinner: React.FC<{
  progress: number;
  size?: 'md' | 'lg' | 'xl';
  showPercentage?: boolean;
  color?: 'primary' | 'success' | 'warning';
  className?: string;
}> = ({ 
  progress, 
  size = 'md', 
  showPercentage = true, 
  color = 'primary',
  className = '' 
}) => {
  const sizeClasses = {
    md: { container: 'w-16 h-16', text: 'text-xs' },
    lg: { container: 'w-20 h-20', text: 'text-sm' },
    xl: { container: 'w-24 h-24', text: 'text-base' }
  };

  const colorClasses = {
    primary: 'text-primary-600',
    success: 'text-success-600', 
    warning: 'text-warning-600'
  };

  const circumference = 2 * Math.PI * 20;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative ${sizeClasses[size].container} ${className}`}>
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="2"
          fill="transparent"
          className="text-gray-200"
        />
        <circle
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="2"
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={`${colorClasses[color]} transition-all duration-300 ease-out`}
        />
      </svg>
      {showPercentage && (
        <div className={`
          absolute inset-0 flex items-center justify-center
          ${sizeClasses[size].text} font-semibold ${colorClasses[color]}
        `}>
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
};

export default LoadingSpinner;