import React, { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
  backdropClassName?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  size = 'md',
  closeOnBackdropClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  className = '',
  backdropClassName = '',
  ariaLabel,
  ariaDescribedBy
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  const sizeClasses = {
    sm: 'max-w-sm mx-mobile-md sm:max-w-md sm:mx-0 md:max-w-lg',
    md: 'max-w-md mx-mobile-md sm:max-w-lg sm:mx-0 md:max-w-xl',
    lg: 'max-w-lg mx-mobile-md sm:max-w-2xl sm:mx-0 md:max-w-3xl',
    xl: 'max-w-2xl mx-mobile-md sm:max-w-4xl sm:mx-0 md:max-w-5xl',
    full: 'max-w-full mx-mobile-xs sm:mx-4 md:mx-6'
  };

  // Get all focusable elements within modal
  const getFocusableElements = useCallback(() => {
    if (!modalRef.current) return [];
    
    const focusableSelectors = [
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'a[href]',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable="true"]'
    ].join(', ');
    
    return Array.from(modalRef.current.querySelectorAll(focusableSelectors)) as HTMLElement[];
  }, []);

  // Focus trap handler
  const handleTabKey = useCallback((event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    
    const focusableElements = getFocusableElements();
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (event.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }, [getFocusableElements]);

  useEffect(() => {
    if (isOpen) {
      // Store previously focused element
      previousActiveElement.current = document.activeElement as HTMLElement;
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      document.body.setAttribute('aria-hidden', 'true');
      
      // Focus first focusable element or modal itself
      setTimeout(() => {
        const focusableElements = getFocusableElements();
        if (focusableElements.length > 0) {
          focusableElements[0].focus();
        } else {
          modalRef.current?.focus();
        }
      }, 100);
      
      // Add focus trap
      document.addEventListener('keydown', handleTabKey);
    } else {
      // Restore body scroll and aria-hidden
      document.body.style.overflow = 'unset';
      document.body.removeAttribute('aria-hidden');
      
      // Remove focus trap
      document.removeEventListener('keydown', handleTabKey);
      
      // Restore focus to previous element
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.body.removeAttribute('aria-hidden');
      document.removeEventListener('keydown', handleTabKey);
    };
  }, [isOpen, handleTabKey, getFocusableElements]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape && isOpen) {
        event.stopPropagation();
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, closeOnEscape]);

  const handleBackdropClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && closeOnBackdropClick) {
      onClose();
    }
  };

  // Handle backdrop keyboard interaction
  const handleBackdropKeyDown = (event: React.KeyboardEvent) => {
    if ((event.key === 'Enter' || event.key === ' ') && closeOnBackdropClick) {
      event.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  const modalContent = (
    <div
      className={`
        fixed inset-0 z-modal flex items-end sm:items-center md:items-center justify-center p-0 sm:p-4 md:p-6
        transition-opacity duration-300 ease-out
        ${isOpen ? 'opacity-100' : 'opacity-0'}
        ${backdropClassName}
      `}
      onClick={handleBackdropClick}
      onKeyDown={handleBackdropKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabel ? undefined : "modal-title"}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300" />
      
      {/* Modal */}
      <div
        ref={modalRef}
        className={`
          relative bg-white rounded-t-xl sm:rounded-xl md:rounded-xl shadow-modal 
          max-h-[95vh] sm:max-h-[90vh] md:max-h-[85vh] overflow-y-auto
          transform transition-all duration-300 ease-out w-full
          ${sizeClasses[size]}
          ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}
          ${className}
        `}
        tabIndex={0}
        role="document"
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="
              absolute top-mobile-md right-mobile-md sm:top-4 sm:right-4 md:top-6 md:right-6 z-10 
              p-2 text-gray-400 hover:text-gray-600
              hover:bg-gray-100 rounded-lg transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              min-h-touch-target min-w-touch-target flex items-center justify-center
              touch-manipulation
            "
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        
        {children}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({ children, className = '' }) => (
  <div className={`px-mobile-md sm:px-6 py-mobile-lg sm:py-4 border-b border-gray-200 ${className}`}>
    <h3 id="modal-title" className="text-mobile-lg sm:text-lg font-semibold text-gray-900 pr-mobile-xl sm:pr-0">
      {children}
    </h3>
  </div>
);

export interface ModalBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalBody: React.FC<ModalBodyProps> = ({ children, className = '' }) => (
  <div className={`px-mobile-md sm:px-6 py-mobile-lg sm:py-6 ${className}`}>
    {children}
  </div>
);

export interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalFooter: React.FC<ModalFooterProps> = ({ children, className = '' }) => (
  <div className={`px-mobile-md sm:px-6 py-mobile-lg sm:py-4 border-t border-gray-200 bg-gray-50 rounded-b-xl sm:rounded-b-xl ${className}`}>
    <div className="flex flex-col-reverse sm:flex-row items-center justify-end space-y-reverse space-y-mobile-sm sm:space-y-0 sm:space-x-3">
      {children}
    </div>
  </div>
);

export default Modal;