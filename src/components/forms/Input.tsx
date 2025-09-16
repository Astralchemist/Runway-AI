import React, { forwardRef, useState } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'filled' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  required?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  variant = 'default',
  size = 'md',
  loading = false,
  required = false,
  className = '',
  disabled,
  type = 'text',
  ...props
}, ref) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const sizeClasses = {
    sm: 'h-10 text-mobile-sm px-3 min-h-10', // Increased for better touch
    md: 'min-h-touch-target h-touch-target text-mobile-base sm:text-sm px-4', // Mobile-optimized touch target
    lg: 'min-h-touch-comfortable h-touch-comfortable text-mobile-lg sm:text-base px-4' // Comfortable touch target
  };

  const variantClasses = {
    default: 'border-gray-200 bg-white focus:border-primary-500 focus:ring-primary-500/20',
    filled: 'border-gray-200 bg-gray-50 focus:border-primary-500 focus:ring-primary-500/20 focus:bg-white',
    outline: 'border-2 border-gray-200 bg-white focus:border-primary-500 focus:ring-0'
  };

  const getInputClasses = () => {
    let classes = `
      block w-full rounded-lg border transition-all duration-200 
      placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0
      disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
      touch-manipulation
      ${sizeClasses[size]} ${variantClasses[variant]}
    `;

    if (error) {
      classes += ' border-error-300 focus:border-error-500 focus:ring-error-500/20';
    }

    if (leftIcon) {
      classes += size === 'sm' ? ' pl-10' : size === 'lg' ? ' pl-12' : ' pl-11'; // Adjusted for larger touch targets
    }

    if (rightIcon || type === 'password' || loading) {
      classes += size === 'sm' ? ' pr-10' : size === 'lg' ? ' pr-12' : ' pr-11'; // Adjusted for larger touch targets
    }

    return classes;
  };

  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'; // Larger icons for better visibility
  const iconPosition = size === 'sm' ? 'top-2.5' : size === 'lg' ? 'top-4' : 'top-3.5'; // Adjusted for larger input heights
  const leftIconPosition = size === 'sm' ? 'left-3' : size === 'lg' ? 'left-3' : 'left-3';
  const rightIconPosition = size === 'sm' ? 'right-3' : size === 'lg' ? 'right-3' : 'right-3';

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label 
          htmlFor={props.id} 
          className="block text-mobile-sm sm:text-sm font-medium text-gray-700 mb-2"
        >
          {label}
          {required && <span className="text-error-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className={`absolute ${leftIconPosition} ${iconPosition} pointer-events-none`}>
            <div className={`${iconSize} text-gray-400 ${focused ? 'text-primary-500' : ''} transition-colors`}>
              {leftIcon}
            </div>
          </div>
        )}

        <input
          ref={ref}
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          className={getInputClasses()}
          disabled={disabled || loading}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? `${props.id}-error` : 
            helperText ? `${props.id}-helper` : undefined
          }
          {...props}
        />

        {loading && (
          <div className={`absolute ${rightIconPosition} ${iconPosition}`}>
            <svg className={`${iconSize} animate-spin text-primary-500`} fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        )}

        {type === 'password' && !loading && (
          <button
            type="button"
            className={`absolute ${rightIconPosition} ${iconPosition} text-gray-400 hover:text-gray-600 focus:outline-none transition-colors p-1 -m-1 min-h-touch-target min-w-touch-target flex items-center justify-center touch-manipulation`}
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? (
              <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464m1.414 1.414L19.07 19.07m-9.606-9.192l-1.414-1.414M2.929 2.929l18.142 18.142" />
              </svg>
            ) : (
              <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}

        {rightIcon && !loading && type !== 'password' && (
          <div className={`absolute ${rightIconPosition} ${iconPosition} pointer-events-none`}>
            <div className={`${iconSize} text-gray-400 ${focused ? 'text-primary-500' : ''} transition-colors`}>
              {rightIcon}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p id={`${props.id}-error`} className="text-sm text-error-600 flex items-center mt-1">
          <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${props.id}-helper`} className="text-sm text-gray-500 mt-1">
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;