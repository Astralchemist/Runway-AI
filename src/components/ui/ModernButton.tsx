import React, { forwardRef } from 'react';

interface ModernButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'glass';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  animate?: boolean;
  gradient?: boolean;
}

const ModernButton = forwardRef<HTMLButtonElement, ModernButtonProps>(({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  animate = true,
  gradient = false,
  children,
  disabled,
  className = '',
  ...props
}, ref) => {
  const sizeClasses = {
    xs: 'h-8 px-3 text-xs min-h-8 gap-1',
    sm: 'h-10 px-4 text-sm min-h-10 gap-2',
    md: 'h-12 px-6 text-sm sm:text-base min-h-12 gap-2',
    lg: 'h-14 px-8 text-base sm:text-lg min-h-14 gap-3',
    xl: 'h-16 px-10 text-lg min-h-16 gap-3'
  };

  const getVariantClasses = () => {
    const baseClasses = "relative overflow-hidden";
    
    switch (variant) {
      case 'primary':
        if (gradient) {
          return `${baseClasses} bg-gradient-to-r from-blue-600 via-blue-600 to-purple-600 hover:from-blue-700 hover:via-blue-700 hover:to-purple-700 active:from-blue-800 active:via-blue-800 active:to-purple-800 text-white border-0 shadow-lg hover:shadow-xl disabled:from-gray-300 disabled:via-gray-300 disabled:to-gray-400`;
        }
        return `${baseClasses} bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:ring-blue-500/50 text-white border border-blue-600 hover:border-blue-700 active:border-blue-800 disabled:bg-gray-300 disabled:border-gray-300 shadow-lg hover:shadow-xl`;
      
      case 'secondary':
        return `${baseClasses} bg-gray-100 hover:bg-gray-200 active:bg-gray-300 focus:ring-gray-500/50 text-gray-900 border border-gray-200 hover:border-gray-300 active:border-gray-400 disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 shadow-sm hover:shadow-md`;
      
      case 'outline':
        return `${baseClasses} bg-white hover:bg-gray-50 active:bg-gray-100 focus:ring-blue-500/50 text-gray-700 hover:text-blue-600 border-2 border-gray-300 hover:border-blue-500 active:border-blue-600 disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 shadow-sm hover:shadow-md`;
      
      case 'ghost':
        return `${baseClasses} bg-transparent hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500/50 text-gray-700 hover:text-gray-900 border border-transparent disabled:text-gray-400 disabled:hover:bg-transparent`;
      
      case 'danger':
        return `${baseClasses} bg-rose-600 hover:bg-rose-700 active:bg-rose-800 focus:ring-rose-500/50 text-white border border-rose-600 hover:border-rose-700 active:border-rose-800 disabled:bg-gray-300 disabled:border-gray-300 shadow-lg hover:shadow-xl`;
      
      case 'success':
        return `${baseClasses} bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 focus:ring-emerald-500/50 text-white border border-emerald-600 hover:border-emerald-700 active:border-emerald-800 disabled:bg-gray-300 disabled:border-gray-300 shadow-lg hover:shadow-xl`;
      
      case 'glass':
        return `${baseClasses} bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-md border border-white/20 hover:border-white/30 text-gray-900 shadow-xl hover:shadow-2xl disabled:bg-white/10 disabled:text-gray-500`;
      
      default:
        return baseClasses;
    }
  };

  const getButtonClasses = () => {
    const baseClasses = `
      inline-flex items-center justify-center font-semibold rounded-xl
      transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:cursor-not-allowed disabled:opacity-60
      touch-manipulation select-none
      ${sizeClasses[size]} ${getVariantClasses()}
    `;

    const animationClasses = animate ? `
      transform hover:scale-105 hover:-translate-y-0.5 active:scale-95
      ${variant === 'glass' ? 'hover:backdrop-blur-lg' : ''}
    ` : '';

    const widthClasses = fullWidth ? 'w-full' : '';

    return `${baseClasses} ${animationClasses} ${widthClasses} ${className}`.trim();
  };

  const iconSize = size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-4 h-4' : size === 'xl' ? 'w-6 h-6' : 'w-5 h-5';

  const LoadingSpinner = () => (
    <div className={`${iconSize} animate-spin`}>
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24">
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
    </div>
  );

  const ButtonContent = () => (
    <>
      {loading ? (
        <>
          <LoadingSpinner />
          {loadingText || children}
        </>
      ) : (
        <>
          {leftIcon && (
            <span className={`${iconSize} flex-shrink-0`}>
              {leftIcon}
            </span>
          )}
          {children && <span className="truncate">{children}</span>}
          {rightIcon && (
            <span className={`${iconSize} flex-shrink-0`}>
              {rightIcon}
            </span>
          )}
        </>
      )}
    </>
  );

  return (
    <button
      ref={ref}
      className={getButtonClasses()}
      disabled={disabled || loading}
      {...props}
    >
      <ButtonContent />
      
      {/* Shine effect on hover */}
      {animate && !disabled && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 transform -translate-x-full hover:translate-x-full pointer-events-none" />
      )}
      
      {/* Ripple effect overlay */}
      {animate && (
        <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10 pointer-events-none" />
      )}
    </button>
  );
});

ModernButton.displayName = 'ModernButton';

export default ModernButton;