import React from 'react';

interface LegendItem {
  name: string;
  color: string;
  value?: string | number;
}

interface ChartLegendProps {
  items: LegendItem[];
  orientation?: 'horizontal' | 'vertical';
  showValues?: boolean;
  className?: string;
}

const ChartLegend: React.FC<ChartLegendProps> = ({
  items,
  orientation = 'horizontal',
  showValues = false,
  className = ''
}) => {
  const containerClasses = orientation === 'horizontal' 
    ? 'flex flex-wrap items-center justify-center gap-4 sm:gap-6'
    : 'flex flex-col space-y-3';

  return (
    <div className={`${containerClasses} ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <div 
            className="w-3 h-3 rounded-full flex-shrink-0" 
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            {item.name}
          </span>
          {showValues && item.value && (
            <span className="text-sm font-semibold text-gray-900">
              {item.value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChartLegend;