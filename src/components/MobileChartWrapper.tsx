import React, { useState, useRef, useEffect } from 'react';
import { ResponsiveContainer } from 'recharts';

export interface MobileChartWrapperProps {
  children: React.ReactNode;
  minWidth?: number;
  height?: number;
  className?: string;
  showScrollHint?: boolean;
}

const MobileChartWrapper: React.FC<MobileChartWrapperProps> = ({
  children,
  minWidth = 600,
  height = 300,
  className = '',
  showScrollHint = true
}) => {
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const checkScrollPosition = () => {
    if (!scrollRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftScroll(scrollLeft > 0);
    setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 1);
  };

  useEffect(() => {
    checkScrollPosition();
    const handleResize = () => checkScrollPosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [children]);

  const handleScroll = () => {
    checkScrollPosition();
    if (!hasScrolled) {
      setHasScrolled(true);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Scroll Hints */}
      {showScrollHint && !hasScrolled && showRightScroll && (
        <div className="absolute top-1/2 right-2 z-10 transform -translate-y-1/2 sm:hidden">
          <div className="bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg animate-bounce flex items-center">
            <span className="mr-1">Scroll</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      )}

      {/* Left Scroll Indicator */}
      {showLeftScroll && (
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none sm:hidden" />
      )}

      {/* Right Scroll Indicator */}
      {showRightScroll && (
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none sm:hidden" />
      )}

      {/* Chart Container */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-400"
        onScroll={handleScroll}
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#d1d5db transparent'
        }}
      >
        <div style={{ minWidth: `${minWidth}px`, width: '100%' }}>
          <ResponsiveContainer width="100%" height={height}>
            {children}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Mobile Touch Scroll Instructions */}
      {showScrollHint && !hasScrolled && showRightScroll && (
        <div className="text-center mt-2 sm:hidden">
          <p className="text-xs text-gray-500">
            Swipe left to see more data
          </p>
        </div>
      )}
    </div>
  );
};

export interface MobileChartLegendProps {
  items: Array<{
    name: string;
    color: string;
    value?: string | number;
  }>;
  className?: string;
}

export const MobileChartLegend: React.FC<MobileChartLegendProps> = ({
  items,
  className = ''
}) => {
  return (
    <div className={`mt-mobile-md ${className}`}>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-mobile-sm sm:gap-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0" 
              style={{ backgroundColor: item.color }} 
            />
            <div className="min-w-0 flex-1">
              <span className="text-mobile-xs sm:text-sm text-gray-700 truncate block">
                {item.name}
              </span>
              {item.value && (
                <span className="text-mobile-xs sm:text-sm font-medium text-gray-900 block">
                  {item.value}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileChartWrapper;