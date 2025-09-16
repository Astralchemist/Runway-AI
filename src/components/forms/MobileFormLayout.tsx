import React from 'react';

export interface MobileFormLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

const MobileFormLayout: React.FC<MobileFormLayoutProps> = ({
  children,
  title,
  subtitle,
  className = '',
  showBackButton = false,
  onBackClick
}) => {
  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      {/* Mobile Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-mobile-md py-mobile-lg">
          <div className="flex items-center">
            {showBackButton && (
              <button
                onClick={onBackClick}
                className="mr-mobile-md p-2 -ml-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors duration-200 min-h-touch-target min-w-touch-target flex items-center justify-center touch-manipulation"
                aria-label="Go back"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <div className="flex-1">
              {title && (
                <h1 className="text-mobile-xl sm:text-2xl font-semibold text-gray-900">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-mobile-sm sm:text-sm text-gray-600 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-mobile-md py-mobile-lg">
        <div className="max-w-md mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
  description?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({
  children,
  className = '',
  label,
  description
}) => {
  return (
    <div className={`space-y-mobile-sm ${className}`}>
      {label && (
        <div className="mb-mobile-lg">
          <h3 className="text-mobile-lg sm:text-lg font-medium text-gray-900 mb-1">
            {label}
          </h3>
          {description && (
            <p className="text-mobile-sm sm:text-sm text-gray-600">
              {description}
            </p>
          )}
        </div>
      )}
      <div className="space-y-mobile-md">
        {children}
      </div>
    </div>
  );
};

export interface FormStackProps {
  children: React.ReactNode;
  direction?: 'vertical' | 'horizontal';
  spacing?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FormStack: React.FC<FormStackProps> = ({
  children,
  direction = 'vertical',
  spacing = 'md',
  className = ''
}) => {
  const spacingClasses = {
    sm: direction === 'vertical' ? 'space-y-mobile-sm' : 'space-x-mobile-sm',
    md: direction === 'vertical' ? 'space-y-mobile-md' : 'space-x-mobile-md',
    lg: direction === 'vertical' ? 'space-y-mobile-lg' : 'space-x-mobile-lg'
  };

  const flexClasses = direction === 'horizontal' 
    ? 'flex flex-col sm:flex-row sm:items-end' 
    : 'flex flex-col';

  return (
    <div className={`${flexClasses} ${spacingClasses[spacing]} ${className}`}>
      {children}
    </div>
  );
};

export interface MobileFormActionsProps {
  children: React.ReactNode;
  className?: string;
  sticky?: boolean;
}

export const MobileFormActions: React.FC<MobileFormActionsProps> = ({
  children,
  className = '',
  sticky = true
}) => {
  const baseClasses = "bg-white border-t border-gray-200 px-mobile-md py-mobile-lg";
  const stickyClasses = sticky ? "sticky bottom-0 z-10" : "";
  
  return (
    <div className={`${baseClasses} ${stickyClasses} ${className}`}>
      <div className="max-w-md mx-auto space-y-mobile-sm">
        {children}
      </div>
    </div>
  );
};

export default MobileFormLayout;