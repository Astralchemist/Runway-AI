import React, { useEffect, useState } from 'react';
import Button from './forms/Button';
import LoadingSpinner from './LoadingSpinner';

export interface SuccessStateProps {
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'outline' | 'ghost';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'outline' | 'ghost';
  };
  type?: 'default' | 'upload' | 'form' | 'payment' | 'save' | 'delete' | 'send';
  showConfetti?: boolean;
  autoHide?: boolean;
  autoHideDelay?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onAutoHide?: () => void;
  showProgress?: boolean;
  progressDuration?: number;
}

const SuccessState: React.FC<SuccessStateProps> = ({
  title,
  message,
  action,
  secondaryAction,
  type = 'default',
  showConfetti = false,
  autoHide = false,
  autoHideDelay = 3000,
  size = 'md',
  className = '',
  onAutoHide,
  showProgress = false,
  progressDuration = 3000
}) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Auto-hide functionality
  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onAutoHide?.();
      }, autoHideDelay);

      return () => clearTimeout(timer);
    }
  }, [autoHide, autoHideDelay, onAutoHide]);

  // Progress bar animation
  useEffect(() => {
    if (showProgress && autoHide) {
      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const newProgress = Math.min((elapsed / progressDuration) * 100, 100);
        setProgress(newProgress);
        
        if (newProgress < 100) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [showProgress, autoHide, progressDuration]);

  const getSuccessContent = () => {
    switch (type) {
      case 'upload':
        return {
          title: title || 'Upload Complete!',
          message: message || 'Your files have been successfully uploaded and processed.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3 3-3M12 12v9" />
            </svg>
          )
        };

      case 'form':
        return {
          title: title || 'Form Submitted!',
          message: message || 'Thank you! Your information has been successfully submitted.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };

      case 'payment':
        return {
          title: title || 'Payment Successful!',
          message: message || 'Your payment has been processed successfully. You will receive a confirmation email shortly.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4M7 7h10l4 12H7l4-12z" />
            </svg>
          )
        };

      case 'save':
        return {
          title: title || 'Changes Saved!',
          message: message || 'Your changes have been saved successfully.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };

      case 'delete':
        return {
          title: title || 'Successfully Deleted!',
          message: message || 'The item has been permanently removed.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )
        };

      case 'send':
        return {
          title: title || 'Message Sent!',
          message: message || 'Your message has been sent successfully.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          )
        };

      default:
        return {
          title: title || 'Success!',
          message: message || 'Operation completed successfully.',
          icon: (
            <svg className="w-full h-full text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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

  const successContent = getSuccessContent();

  if (!isVisible) return null;

  return (
    <div className={`text-center ${sizeClasses[size].container} ${className} relative`}>
      {/* Progress bar */}
      {showProgress && autoHide && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-success-500 transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Confetti effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <div 
                className="w-2 h-2 rounded-full"
                style={{ 
                  backgroundColor: ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6'][Math.floor(Math.random() * 5)]
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className={`flex flex-col items-center ${sizeClasses[size].spacing} animate-fade-in`}>
        {/* Animated Icon */}
        <div className={`flex-shrink-0 ${sizeClasses[size].icon} animate-scale-in`}>
          <div className="relative">
            {successContent.icon}
            {/* Success pulse animation */}
            <div className="absolute inset-0 rounded-full bg-success-400 opacity-25 animate-ping" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-mobile-sm sm:space-y-3 max-w-lg mx-auto px-mobile-md sm:px-0">
          <h3 className={`font-semibold text-gray-900 ${sizeClasses[size].title} animate-fade-in-up`}
              style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            {successContent.title}
          </h3>
          
          <p className={`text-gray-600 leading-relaxed ${sizeClasses[size].message} animate-fade-in-up`}
             style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            {successContent.message}
          </p>
        </div>

        {/* Actions */}
        {(action || secondaryAction) && (
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-mobile-sm sm:space-y-0 sm:space-x-3 w-full max-w-xs sm:max-w-none animate-fade-in-up"
               style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
            {action && (
              <Button
                variant={action.variant || 'primary'}
                onClick={action.onClick}
                size="md"
                className="w-full sm:w-auto min-h-touch-target touch-manipulation"
              >
                {action.label}
              </Button>
            )}
            
            {secondaryAction && (
              <Button
                variant={secondaryAction.variant || 'outline'}
                onClick={secondaryAction.onClick}
                size="md"
                className="w-full sm:w-auto min-h-touch-target touch-manipulation"
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Specialized success components

export const SaveSuccess: React.FC<{
  onContinue?: () => void;
  autoHide?: boolean;
  className?: string;
}> = ({ onContinue, autoHide = true, className = '' }) => (
  <SuccessState
    type="save"
    autoHide={autoHide}
    showProgress={autoHide}
    action={onContinue ? {
      label: 'Continue',
      onClick: onContinue
    } : undefined}
    size="sm"
    className={className}
  />
);

export const FormSuccess: React.FC<{
  title?: string;
  message?: string;
  onViewDetails?: () => void;
  onSubmitAnother?: () => void;
  className?: string;
}> = ({ title, message, onViewDetails, onSubmitAnother, className = '' }) => (
  <SuccessState
    type="form"
    title={title}
    message={message}
    action={onViewDetails ? {
      label: 'View Details',
      onClick: onViewDetails
    } : undefined}
    secondaryAction={onSubmitAnother ? {
      label: 'Submit Another',
      onClick: onSubmitAnother,
      variant: 'outline'
    } : undefined}
    showConfetti={true}
    className={className}
  />
);

export const PaymentSuccess: React.FC<{
  onViewReceipt?: () => void;
  onContinueShopping?: () => void;
  className?: string;
}> = ({ onViewReceipt, onContinueShopping, className = '' }) => (
  <SuccessState
    type="payment"
    action={onViewReceipt ? {
      label: 'View Receipt',
      onClick: onViewReceipt
    } : undefined}
    secondaryAction={onContinueShopping ? {
      label: 'Continue Shopping',
      onClick: onContinueShopping,
      variant: 'outline'
    } : undefined}
    showConfetti={true}
    size="lg"
    className={className}
  />
);

export const UploadSuccess: React.FC<{
  fileCount?: number;
  onViewFiles?: () => void;
  onUploadMore?: () => void;
  className?: string;
}> = ({ fileCount, onViewFiles, onUploadMore, className = '' }) => (
  <SuccessState
    type="upload"
    message={fileCount ? 
      `${fileCount} file${fileCount !== 1 ? 's' : ''} uploaded successfully!` : 
      'Your files have been successfully uploaded and processed.'
    }
    action={onViewFiles ? {
      label: 'View Files',
      onClick: onViewFiles
    } : undefined}
    secondaryAction={onUploadMore ? {
      label: 'Upload More',
      onClick: onUploadMore,
      variant: 'outline'
    } : undefined}
    className={className}
  />
);

// Inline success message for forms
export const InlineSuccess: React.FC<{
  message: string;
  autoHide?: boolean;
  className?: string;
}> = ({ message, autoHide = true, className = '' }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => setIsVisible(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [autoHide]);

  if (!isVisible) return null;

  return (
    <div className={`flex items-center space-x-2 text-success-700 bg-success-50 border border-success-200 rounded-lg p-3 animate-fade-in ${className}`}>
      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

export default SuccessState;