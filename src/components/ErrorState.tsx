import React, { useState } from 'react';
import Button from './forms/Button';
import LoadingSpinner from './LoadingSpinner';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  error?: Error | string | null;
  onRetry?: () => void | Promise<void>;
  onReport?: () => void;
  type?: 'network' | 'server' | 'validation' | 'permission' | 'generic';
  showDetails?: boolean;
  retryLabel?: string;
  reportLabel?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  allowRetry?: boolean;
  maxRetries?: number;
}

const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  message,
  error,
  onRetry,
  onReport,
  type = 'generic',
  showDetails = false,
  retryLabel = 'Try Again',
  reportLabel = 'Report Issue',
  className = '',
  size = 'md',
  allowRetry = true,
  maxRetries = 3
}) => {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  const [showFullError, setShowFullError] = useState(false);

  const getErrorContent = () => {
    switch (type) {
      case 'network':
        return {
          title: title || 'Connection Problem',
          message: message || 'Unable to connect to our servers. Please check your internet connection and try again.',
          icon: (
            <svg className="w-full h-full text-error-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M12 9v2m0 4h.01M8.5 21l3-9 3 9h-6z M3 3l18 18" />
            </svg>
          )
        };

      case 'server':
        return {
          title: title || 'Server Error',
          message: message || 'Something went wrong on our end. Our team has been notified and is working to fix this.',
          icon: (
            <svg className="w-full h-full text-error-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M5 12h14M12 5l7 7-7 7" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M19 21V3H5v18l7-7 7 7z" />
            </svg>
          )
        };

      case 'validation':
        return {
          title: title || 'Invalid Data',
          message: message || 'Please check your input and try again. Some required information may be missing or invalid.',
          icon: (
            <svg className="w-full h-full text-warning-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
            </svg>
          )
        };

      case 'permission':
        return {
          title: title || 'Access Denied',
          message: message || 'You don\'t have permission to access this resource. Please contact your administrator.',
          icon: (
            <svg className="w-full h-full text-error-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M12 15v2m0 0v2m0-2h2m-2 0H10m2-5V9m0 0V7m0 2h2m-2 0H10" />
              <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
            </svg>
          )
        };

      default:
        return {
          title: title || 'Something went wrong',
          message: message || 'An unexpected error occurred. Please try again or contact support if the problem persists.',
          icon: (
            <svg className="w-full h-full text-error-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          )
        };
    }
  };

  const sizeClasses = {
    sm: {
      container: 'py-mobile-lg sm:py-8',
      icon: 'w-12 h-12 sm:w-16 sm:h-16',
      title: 'text-mobile-lg sm:text-lg',
      message: 'text-mobile-sm sm:text-sm',
      spacing: 'space-y-mobile-md sm:space-y-4'
    },
    md: {
      container: 'py-mobile-xl sm:py-12',
      icon: 'w-16 h-16 sm:w-20 sm:h-20',
      title: 'text-mobile-xl sm:text-xl',
      message: 'text-mobile-base sm:text-base',
      spacing: 'space-y-mobile-lg sm:space-y-6'
    },
    lg: {
      container: 'py-16 sm:py-20',
      icon: 'w-20 h-20 sm:w-24 sm:h-24',
      title: 'text-xl sm:text-2xl',
      message: 'text-mobile-lg sm:text-lg',
      spacing: 'space-y-mobile-xl sm:space-y-8'
    }
  };

  const errorContent = getErrorContent();
  const canRetry = allowRetry && onRetry && retryCount < maxRetries;
  
  const handleRetry = async () => {
    if (!onRetry || isRetrying || retryCount >= maxRetries) return;
    
    setIsRetrying(true);
    setRetryCount(prev => prev + 1);
    
    try {
      await onRetry();
    } finally {
      setIsRetrying(false);
    }
  };

  const getErrorMessage = () => {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message;
    return null;
  };

  const getErrorStack = () => {
    if (error instanceof Error) return error.stack;
    return null;
  };

  return (
    <div className={`text-center ${sizeClasses[size].container} ${className}`}>
      <div className={`flex flex-col items-center ${sizeClasses[size].spacing}`}>
        {/* Icon */}
        <div className={`flex-shrink-0 ${sizeClasses[size].icon}`}>
          {errorContent.icon}
        </div>

        {/* Content */}
        <div className="space-y-mobile-sm sm:space-y-3 max-w-lg mx-auto px-mobile-md sm:px-0">
          <h3 className={`font-semibold text-gray-900 ${sizeClasses[size].title}`}>
            {errorContent.title}
          </h3>
          
          <p className={`text-gray-600 leading-relaxed ${sizeClasses[size].message}`}>
            {errorContent.message}
          </p>

          {/* Error Details */}
          {(showDetails || error) && (
            <div className="mt-mobile-md sm:mt-4">
              {getErrorMessage() && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-mobile-sm sm:p-3 text-left">
                  <div className="flex items-start justify-between">
                    <p className="text-red-800 text-mobile-xs sm:text-sm font-mono break-words flex-1">
                      {showFullError ? getErrorMessage() : `${getErrorMessage()?.slice(0, 100)}${getErrorMessage()?.length > 100 ? '...' : ''}`}
                    </p>
                    {getErrorMessage()?.length > 100 && (
                      <button
                        onClick={() => setShowFullError(!showFullError)}
                        className="ml-2 text-red-600 text-xs underline flex-shrink-0 hover:text-red-800"
                      >
                        {showFullError ? 'Less' : 'More'}
                      </button>
                    )}
                  </div>
                  
                  {showFullError && getErrorStack() && (
                    <details className="mt-2">
                      <summary className="text-red-600 text-xs cursor-pointer hover:text-red-800">
                        Stack trace
                      </summary>
                      <pre className="text-red-700 text-xs mt-1 overflow-auto max-h-32 whitespace-pre-wrap">
                        {getErrorStack()}
                      </pre>
                    </details>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Retry Counter */}
          {retryCount > 0 && (
            <p className="text-gray-500 text-mobile-xs sm:text-xs">
              Attempt {retryCount}{maxRetries > 1 ? ` of ${maxRetries}` : ''}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-mobile-sm sm:space-y-0 sm:space-x-3 w-full max-w-xs sm:max-w-none">
          {canRetry && (
            <Button
              variant="primary"
              onClick={handleRetry}
              disabled={isRetrying}
              size="md"
              className="w-full sm:w-auto min-h-touch-target touch-manipulation relative"
            >
              {isRetrying ? (
                <>
                  <LoadingSpinner size="xs" color="white" className="mr-2" />
                  Retrying...
                </>
              ) : (
                retryLabel
              )}
            </Button>
          )}
          
          {!canRetry && retryCount >= maxRetries && (
            <p className="text-red-600 text-mobile-sm sm:text-sm font-medium">
              Maximum retry attempts reached
            </p>
          )}

          {onReport && (
            <Button
              variant="outline"
              onClick={onReport}
              size="md"
              className="w-full sm:w-auto min-h-touch-target touch-manipulation"
            >
              {reportLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

// Specialized error components for common scenarios

export const NetworkError: React.FC<{
  onRetry?: () => void | Promise<void>;
  className?: string;
}> = ({ onRetry, className = '' }) => (
  <ErrorState
    type="network"
    onRetry={onRetry}
    className={className}
  />
);

export const ServerError: React.FC<{
  onRetry?: () => void | Promise<void>;
  onReport?: () => void;
  className?: string;
}> = ({ onRetry, onReport, className = '' }) => (
  <ErrorState
    type="server"
    onRetry={onRetry}
    onReport={onReport}
    className={className}
  />
);

export const ValidationError: React.FC<{
  message?: string;
  onRetry?: () => void | Promise<void>;
  className?: string;
}> = ({ message, onRetry, className = '' }) => (
  <ErrorState
    type="validation"
    message={message}
    onRetry={onRetry}
    size="sm"
    className={className}
  />
);

export const PermissionError: React.FC<{
  onReport?: () => void;
  className?: string;
}> = ({ onReport, className = '' }) => (
  <ErrorState
    type="permission"
    onReport={onReport}
    allowRetry={false}
    className={className}
  />
);

// Error boundary component for React error handling
export const ErrorBoundaryFallback: React.FC<{
  error: Error;
  resetErrorBoundary: () => void;
}> = ({ error, resetErrorBoundary }) => (
  <ErrorState
    title="Application Error"
    message="Something went wrong while rendering this page. Try refreshing or report this issue if it persists."
    error={error}
    onRetry={resetErrorBoundary}
    onReport={() => {
      // Could integrate with error reporting service
      console.error('Error reported:', error);
    }}
    showDetails={process.env.NODE_ENV === 'development'}
    size="lg"
    className="min-h-screen flex items-center justify-center"
  />
);

export default ErrorState;