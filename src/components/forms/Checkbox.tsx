import React, { forwardRef } from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'card';
  indeterminate?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
  label,
  description,
  error,
  size = 'md',
  variant = 'default',
  indeterminate = false,
  className = '',
  disabled,
  checked,
  ...props
}, ref) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const getCheckboxClasses = () => {
    let classes = `
      rounded border-gray-300 text-primary-600 
      focus:ring-primary-500 focus:ring-offset-0 focus:ring-2
      disabled:opacity-50 disabled:cursor-not-allowed
      transition-all duration-200
      ${sizeClasses[size]}
    `;

    if (error) {
      classes += ' border-error-300 focus:ring-error-500';
    }

    return classes;
  };

  const getContainerClasses = () => {
    if (variant === 'card') {
      return `
        relative flex p-4 border rounded-lg cursor-pointer
        ${checked ? 'bg-primary-50 border-primary-200' : 'bg-white border-gray-200'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}
        ${error ? 'border-error-300' : ''}
        transition-all duration-200
      `;
    }
    return 'relative flex items-start';
  };

  const getLabelClasses = () => {
    const baseClasses = `
      font-medium transition-colors duration-200
      ${disabled ? 'text-gray-400' : 'text-gray-900'}
    `;

    if (variant === 'card') {
      return `${baseClasses} text-sm`;
    }

    return `${baseClasses} ${
      size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-base' : 'text-sm'
    }`;
  };

  return (
    <div className={className}>
      <div className={getContainerClasses()}>
        <div className="flex items-center h-5">
          <input
            ref={ref}
            type="checkbox"
            className={getCheckboxClasses()}
            disabled={disabled}
            checked={checked}
            {...props}
          />
        </div>
        
        {(label || description) && (
          <div className="ml-3 text-sm">
            {label && (
              <label 
                htmlFor={props.id}
                className={getLabelClasses()}
              >
                {label}
              </label>
            )}
            {description && (
              <p className={`
                text-gray-500 mt-1
                ${size === 'sm' ? 'text-xs' : 'text-sm'}
                ${disabled ? 'text-gray-400' : ''}
              `}>
                {description}
              </p>
            )}
          </div>
        )}

        {variant === 'card' && checked && (
          <div className="absolute top-4 right-4">
            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-error-600 flex items-center">
          <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;