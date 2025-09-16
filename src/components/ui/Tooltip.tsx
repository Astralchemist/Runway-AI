import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click' | 'focus';
  delay?: number;
  offset?: number;
  className?: string;
  disabled?: boolean;
  arrow?: boolean;
  maxWidth?: string;
}

const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  trigger = 'hover',
  delay = 200,
  offset = 8,
  className = '',
  disabled = false,
  arrow = true,
  maxWidth = '200px'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [actualPlacement, setActualPlacement] = useState(placement);
  
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const showTooltip = () => {
    if (disabled) return;
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    setIsVisible(false);
  };

  const calculatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const scrollX = window.pageXOffset;
    const scrollY = window.pageYOffset;
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    
    let top = 0;
    let left = 0;
    let finalPlacement = placement;

    // Calculate initial position based on preferred placement
    switch (placement) {
      case 'top':
        top = triggerRect.top + scrollY - tooltipRect.height - offset;
        left = triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = triggerRect.bottom + scrollY + offset;
        left = triggerRect.left + scrollX + (triggerRect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.left + scrollX - tooltipRect.width - offset;
        break;
      case 'right':
        top = triggerRect.top + scrollY + (triggerRect.height - tooltipRect.height) / 2;
        left = triggerRect.right + scrollX + offset;
        break;
    }

    // Check if tooltip would be outside viewport and flip if necessary
    if (placement === 'top' && top < scrollY) {
      top = triggerRect.bottom + scrollY + offset;
      finalPlacement = 'bottom';
    } else if (placement === 'bottom' && top + tooltipRect.height > scrollY + viewport.height) {
      top = triggerRect.top + scrollY - tooltipRect.height - offset;
      finalPlacement = 'top';
    } else if (placement === 'left' && left < scrollX) {
      left = triggerRect.right + scrollX + offset;
      finalPlacement = 'right';
    } else if (placement === 'right' && left + tooltipRect.width > scrollX + viewport.width) {
      left = triggerRect.left + scrollX - tooltipRect.width - offset;
      finalPlacement = 'left';
    }

    // Constrain horizontal position for top/bottom placements
    if (finalPlacement === 'top' || finalPlacement === 'bottom') {
      left = Math.max(scrollX + 8, Math.min(left, scrollX + viewport.width - tooltipRect.width - 8));
    }

    // Constrain vertical position for left/right placements
    if (finalPlacement === 'left' || finalPlacement === 'right') {
      top = Math.max(scrollY + 8, Math.min(top, scrollY + viewport.height - tooltipRect.height - 8));
    }

    setTooltipPosition({ top, left });
    setActualPlacement(finalPlacement);
  };

  useEffect(() => {
    if (isVisible) {
      calculatePosition();
    }
  }, [isVisible, content]);

  useEffect(() => {
    const handleResize = () => {
      if (isVisible) {
        calculatePosition();
      }
    };

    const handleScroll = () => {
      if (isVisible) {
        calculatePosition();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isVisible]);

  const handleTriggerEvents = () => {
    const events: any = {};

    if (trigger === 'hover') {
      events.onMouseEnter = showTooltip;
      events.onMouseLeave = hideTooltip;
    } else if (trigger === 'click') {
      events.onClick = () => {
        if (isVisible) {
          hideTooltip();
        } else {
          showTooltip();
        }
      };
    } else if (trigger === 'focus') {
      events.onFocus = showTooltip;
      events.onBlur = hideTooltip;
    }

    return events;
  };

  const getArrowClasses = () => {
    const baseClasses = 'absolute w-2 h-2 bg-gray-900 transform rotate-45';
    
    switch (actualPlacement) {
      case 'top':
        return `${baseClasses} -bottom-1 left-1/2 -translate-x-1/2`;
      case 'bottom':
        return `${baseClasses} -top-1 left-1/2 -translate-x-1/2`;
      case 'left':
        return `${baseClasses} -right-1 top-1/2 -translate-y-1/2`;
      case 'right':
        return `${baseClasses} -left-1 top-1/2 -translate-y-1/2`;
      default:
        return baseClasses;
    }
  };

  const getTooltipClasses = () => {
    const baseClasses = `
      px-3 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-tooltip
      transition-all duration-200 ease-out z-tooltip
      ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
      ${className}
    `;

    return baseClasses;
  };

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-block"
        {...handleTriggerEvents()}
      >
        {children}
      </div>

      {createPortal(
        <div
          ref={tooltipRef}
          className={getTooltipClasses()}
          style={{
            position: 'absolute',
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
            maxWidth,
            visibility: isVisible ? 'visible' : 'hidden'
          }}
          role="tooltip"
        >
          {content}
          {arrow && <div className={getArrowClasses()} />}
        </div>,
        document.body
      )}
    </>
  );
};

export default Tooltip;