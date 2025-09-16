import React, { forwardRef } from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  children,
  disabled,
  className = '',
  ...props
}, ref) => {
  const sizeClasses = {
    xs: 'h-8 px-2 text-xs min-h-8', // Increased from h-6 for better touch
    sm: 'h-10 px-3 text-sm min-h-10', // Increased from h-8 for better touch
    md: 'min-h-touch-target h-touch-target px-4 text-sm sm:text-base', // Mobile-first touch target
    lg: 'min-h-touch-comfortable h-touch-comfortable px-6 text-base sm:text-lg', // Comfortable touch target
    xl: 'h-14 px-8 text-base sm:text-lg min-h-14' // Extra large for important actions
  };

  const variantClasses = {
    primary: `
      bg-primary-600 hover:bg-primary-700 active:bg-primary-800 focus:ring-primary-500/50 
      text-white border border-primary-600 hover:border-primary-700 active:border-primary-800
      disabled:bg-primary-300 disabled:border-primary-300
    `,
    secondary: `
      bg-gray-100 hover:bg-gray-200 active:bg-gray-300 focus:ring-gray-500/50 
      text-gray-900 border border-gray-200 hover:border-gray-300 active:border-gray-400
      disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200
    `,
    outline: `
      bg-white hover:bg-gray-50 active:bg-gray-100 focus:ring-primary-500/50 
      text-gray-700 border border-gray-300 hover:border-gray-400 active:border-primary-500
      disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200
    `,
    ghost: `
      bg-transparent hover:bg-gray-100 active:bg-gray-200 focus:ring-gray-500/50 
      text-gray-700 border border-transparent
      disabled:text-gray-400 disabled:hover:bg-transparent
    `,
    danger: `
      bg-error-600 hover:bg-error-700 active:bg-error-800 focus:ring-error-500/50 
      text-white border border-error-600 hover:border-error-700 active:border-error-800
      disabled:bg-error-300 disabled:border-error-300
    `
  };

  const getButtonClasses = () => {
    let classes = `
      inline-flex items-center justify-center font-medium rounded-lg
      transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:cursor-not-allowed disabled:opacity-60
      touch-manipulation select-none
      ${sizeClasses[size]} ${variantClasses[variant]}
    `;

    if (fullWidth) {
      classes += ' w-full';
    }

    return classes + ' ' + className;
  };

  const iconSize = size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  const LoadingSpinner = () => (
    <svg 
      className={`${iconSize} animate-spin ${children || loadingText ? 'mr-2' : ''}`} 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <button
      ref={ref}
      className={getButtonClasses()}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <LoadingSpinner />
          {loadingText || children}
        </>
      ) : (
        <>
          {leftIcon && (
            <span className={`${iconSize} ${children ? 'mr-2' : ''}`}>
              {leftIcon}
            </span>
          )}
          {children}
          {rightIcon && (
            <span className={`${iconSize} ${children ? 'ml-2' : ''}`}>
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;