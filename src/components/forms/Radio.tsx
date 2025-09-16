import React, { forwardRef } from 'react';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'card';
}

export interface RadioGroupProps {
  label?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(({
  label,
  description,
  error,
  size = 'md',
  variant = 'default',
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

  const getRadioClasses = () => {
    let classes = `
      border-gray-300 text-primary-600 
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
            type="radio"
            className={getRadioClasses()}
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
            <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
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

Radio.displayName = 'Radio';

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  error,
  children,
  className = ''
}) => {
  return (
    <fieldset className={`space-y-4 ${className}`}>
      {label && (
        <legend className="text-sm font-medium text-gray-700">
          {label}
        </legend>
      )}
      
      <div className="space-y-3">
        {children}
      </div>

      {error && (
        <p className="text-sm text-error-600 flex items-center">
          <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default Radio;