import React, { useState, useEffect } from 'react';
import LoadingSpinner, { ProgressSpinner } from './LoadingSpinner';
import { CardSkeleton, ChartSkeleton, ListItemSkeleton } from './LoadingSkeleton';

export interface ProgressiveLoaderProps {
  children: React.ReactNode;
  loading: boolean;
  skeleton?: 'card' | 'chart' | 'list' | 'custom';
  customSkeleton?: React.ReactNode;
  stages?: LoadingStage[];
  showProgress?: boolean;
  className?: string;
  minLoadTime?: number;
}

export interface LoadingStage {
  id: string;
  label: string;
  duration: number;
  progress: number;
}

const ProgressiveLoader: React.FC<ProgressiveLoaderProps> = ({
  children,
  loading,
  skeleton = 'card',
  customSkeleton,
  stages = [],
  showProgress = false,
  className = '',
  minLoadTime = 500
}) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMinTimeElapsed, setIsMinTimeElapsed] = useState(false);

  useEffect(() => {
    if (loading) {
      setCurrentStage(0);
      setProgress(0);
      setIsMinTimeElapsed(false);

      // Minimum loading time
      const minTimer = setTimeout(() => {
        setIsMinTimeElapsed(true);
      }, minLoadTime);

      return () => clearTimeout(minTimer);
    }
  }, [loading, minLoadTime]);

  useEffect(() => {
    if (loading && stages.length > 0) {
      const stageTimers: NodeJS.Timeout[] = [];
      let totalDuration = 0;

      stages.forEach((stage, index) => {
        totalDuration += stage.duration;
        
        const timer = setTimeout(() => {
          setCurrentStage(index + 1);
          setProgress(stage.progress);
        }, totalDuration);

        stageTimers.push(timer);
      });

      return () => {
        stageTimers.forEach(timer => clearTimeout(timer));
      };
    }
  }, [loading, stages]);

  const renderSkeleton = () => {
    if (customSkeleton) {
      return customSkeleton;
    }

    switch (skeleton) {
      case 'card':
        return <CardSkeleton />;
      case 'chart':
        return <ChartSkeleton />;
      case 'list':
        return (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <ListItemSkeleton key={index} />
            ))}
          </div>
        );
      default:
        return <CardSkeleton />;
    }
  };

  const renderProgressiveLoading = () => {
    if (stages.length === 0) {
      return renderSkeleton();
    }

    const currentStageData = stages[Math.min(currentStage, stages.length - 1)];

    return (
      <div className="flex flex-col items-center justify-center space-y-mobile-lg sm:space-y-6 py-mobile-xl sm:py-16">
        {showProgress && (
          <ProgressSpinner 
            progress={progress} 
            size="lg"
            showPercentage={true}
          />
        )}
        
        <div className="text-center space-y-mobile-sm sm:space-y-2">
          <LoadingSpinner 
            size="lg" 
            variant="spinner"
            color="primary"
          />
          
          {currentStageData && (
            <div className="space-y-1">
              <p className="text-mobile-base sm:text-lg font-medium text-gray-900">
                {currentStageData.label}
              </p>
              <div className="w-48 bg-gray-200 rounded-full h-2 mx-auto">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (!loading || (loading && isMinTimeElapsed && !loading)) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={className}>
      {renderProgressiveLoading()}
    </div>
  );
};

// Multi-step loader for complex operations
export const MultiStepLoader: React.FC<{
  steps: LoadingStage[];
  currentStep: number;
  className?: string;
}> = ({ steps, currentStep, className = '' }) => {
  return (
    <div className={`space-y-mobile-lg sm:space-y-6 ${className}`}>
      <div className="flex items-center justify-center">
        <LoadingSpinner size="xl" variant="ring" />
      </div>

      <div className="space-y-mobile-md sm:space-y-4">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const isPending = index > currentStep;

          return (
            <div key={step.id} className="flex items-center space-x-mobile-md sm:space-x-4">
              <div className={`
                w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center
                transition-all duration-300 ease-out
                ${isCompleted 
                  ? 'bg-success-100 text-success-600' 
                  : isActive 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'bg-gray-100 text-gray-400'
                }
              `}>
                {isCompleted ? (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : isActive ? (
                  <LoadingSpinner size="xs" />
                ) : (
                  <span className="text-mobile-xs sm:text-sm font-semibold">{index + 1}</span>
                )}
              </div>

              <div className="flex-1">
                <p className={`
                  text-mobile-sm sm:text-sm font-medium transition-colors duration-300
                  ${isActive ? 'text-primary-900' : isCompleted ? 'text-success-900' : 'text-gray-500'}
                `}>
                  {step.label}
                </p>
                {isActive && (
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                    <div 
                      className="bg-primary-600 h-1.5 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${step.progress}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Lazy loading wrapper with intersection observer
export const LazyLoader: React.FC<{
  children: React.ReactNode;
  skeleton?: React.ReactNode;
  onLoad?: () => void;
  threshold?: number;
  className?: string;
}> = ({ 
  children, 
  skeleton = <CardSkeleton />, 
  onLoad,
  threshold = 0.1,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [ref, setRef] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasLoaded) {
          setIsVisible(true);
          setHasLoaded(true);
          onLoad?.();
        }
      },
      { threshold }
    );

    observer.observe(ref);

    return () => {
      observer.unobserve(ref);
    };
  }, [ref, threshold, hasLoaded, onLoad]);

  return (
    <div ref={setRef} className={className}>
      {isVisible ? children : skeleton}
    </div>
  );
};

// Staggered list loader
export const StaggeredLoader: React.FC<{
  items: any[];
  renderItem: (item: any, index: number) => React.ReactNode;
  loading: boolean;
  staggerDelay?: number;
  skeleton?: React.ReactNode;
  className?: string;
}> = ({ 
  items, 
  renderItem, 
  loading,
  staggerDelay = 100,
  skeleton = <ListItemSkeleton />,
  className = ''
}) => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!loading && items.length > 0) {
      setVisibleCount(0);
      
      const timers: NodeJS.Timeout[] = [];
      
      items.forEach((_, index) => {
        const timer = setTimeout(() => {
          setVisibleCount(prev => prev + 1);
        }, index * staggerDelay);
        
        timers.push(timer);
      });

      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };
    }
  }, [loading, items.length, staggerDelay]);

  if (loading) {
    return (
      <div className={`space-y-mobile-sm sm:space-y-2 ${className}`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="animate-pulse" style={{ animationDelay: `${index * 100}ms` }}>
            {skeleton}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-mobile-sm sm:space-y-2 ${className}`}>
      {items.slice(0, visibleCount).map((item, index) => (
        <div 
          key={index} 
          className="animate-fade-in"
          style={{ 
            animationDelay: `${index * staggerDelay}ms`,
            animationFillMode: 'both'
          }}
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
};

export default ProgressiveLoader;