import React from 'react';

export interface Step {
  id: string;
  label: string;
  description?: string;
  completed?: boolean;
  current?: boolean;
  disabled?: boolean;
}

export interface ProgressIndicatorProps {
  steps: Step[];
  variant?: 'linear' | 'dots' | 'numbers';
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  showDescription?: boolean;
  className?: string;
  onStepClick?: (step: Step, index: number) => void;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  variant = 'linear',
  size = 'md',
  showLabels = true,
  showDescription = false,
  className = '',
  onStepClick
}) => {
  const sizeClasses = {
    sm: {
      circle: 'w-6 h-6',
      text: 'text-xs',
      label: 'text-xs',
      description: 'text-xs'
    },
    md: {
      circle: 'w-8 h-8',
      text: 'text-sm',
      label: 'text-sm',
      description: 'text-xs'
    },
    lg: {
      circle: 'w-10 h-10',
      text: 'text-base',
      label: 'text-base',
      description: 'text-sm'
    }
  };

  const getStepClasses = (step: Step, index: number) => {
    const isClickable = onStepClick && !step.disabled;
    
    let classes = `
      flex items-center justify-center rounded-full border-2 font-medium transition-all duration-200
      ${sizeClasses[size].circle} ${sizeClasses[size].text}
    `;

    if (step.completed) {
      classes += ' bg-primary-600 border-primary-600 text-white';
    } else if (step.current) {
      classes += ' bg-primary-50 border-primary-600 text-primary-600';
    } else if (step.disabled) {
      classes += ' bg-gray-100 border-gray-200 text-gray-400';
    } else {
      classes += ' bg-white border-gray-300 text-gray-500';
    }

    if (isClickable) {
      classes += ' cursor-pointer hover:scale-105';
    }

    return classes;
  };

  const getConnectorClasses = (prevStep: Step, currentStep: Step) => {
    let classes = 'flex-1 h-0.5 mx-2 transition-all duration-300';
    
    if (prevStep.completed && currentStep.completed) {
      classes += ' bg-primary-600';
    } else if (prevStep.completed) {
      classes += ' bg-gradient-to-r from-primary-600 to-gray-200';
    } else {
      classes += ' bg-gray-200';
    }

    return classes;
  };

  const renderStepContent = (step: Step, index: number) => {
    if (variant === 'numbers') {
      return step.completed ? (
        <svg className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      ) : (
        index + 1
      );
    }

    if (variant === 'dots') {
      return (
        <div className={`
          rounded-full transition-all duration-200
          ${step.completed || step.current ? 'bg-current' : 'bg-gray-400'}
          ${size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-3 h-3' : 'w-2.5 h-2.5'}
        `} />
      );
    }

    // Linear variant
    return step.completed ? (
      <svg className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ) : (
      index + 1
    );
  };

  if (variant === 'dots') {
    return (
      <div className={`flex items-center justify-center space-x-2 ${className}`}>
        {steps.map((step, index) => (
          <button
            key={step.id}
            className={getStepClasses(step, index)}
            onClick={() => onStepClick && !step.disabled && onStepClick(step, index)}
            disabled={step.disabled}
            aria-label={`Step ${index + 1}: ${step.label}`}
          >
            {renderStepContent(step, index)}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Steps */}
      <div className="flex items-center">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <button
                className={getStepClasses(step, index)}
                onClick={() => onStepClick && !step.disabled && onStepClick(step, index)}
                disabled={step.disabled || !onStepClick}
                aria-label={`Step ${index + 1}: ${step.label}`}
              >
                {renderStepContent(step, index)}
              </button>
              
              {showLabels && (
                <div className="mt-2 text-center">
                  <p className={`
                    font-medium transition-colors duration-200
                    ${sizeClasses[size].label}
                    ${step.current ? 'text-primary-600' : step.completed ? 'text-gray-900' : 'text-gray-500'}
                  `}>
                    {step.label}
                  </p>
                  {showDescription && step.description && (
                    <p className={`
                      text-gray-500 mt-1 max-w-xs
                      ${sizeClasses[size].description}
                    `}>
                      {step.description}
                    </p>
                  )}
                </div>
              )}
            </div>
            
            {index < steps.length - 1 && (
              <div className={getConnectorClasses(step, steps[index + 1])} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Mobile-friendly labels for linear variant when showLabels is false */}
      {!showLabels && variant === 'linear' && (
        <div className="mt-4 sm:hidden">
          {steps.map((step, index) => (
            step.current && (
              <div key={step.id} className="text-center">
                <p className="text-sm font-medium text-gray-900">{step.label}</p>
                {step.description && (
                  <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                )}
              </div>
            )
          ))}
        </div>
      )}
    </div>
  );
};

export default ProgressIndicator;