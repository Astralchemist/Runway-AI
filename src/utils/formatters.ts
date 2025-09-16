// Currency formatting
export const formatCurrency = (value: number, options?: Intl.NumberFormatOptions): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options
  }).format(value);
};

// Large number formatting (K, M, B)
export const formatLargeNumber = (value: number): string => {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`;
  } else if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
};

// Currency with K/M suffix
export const formatCurrencyCompact = (value: number): string => {
  const formatted = formatLargeNumber(value);
  return `$${formatted}`;
};

// Percentage formatting
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

// Date formatting
export const formatDate = (date: Date | string, format: 'short' | 'medium' | 'long' = 'medium'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  switch (format) {
    case 'short':
      return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    case 'long':
      return dateObj.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    default:
      return dateObj.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
  }
};

// Number with commas
export const formatNumber = (value: number): string => {
  return value.toLocaleString('en-US');
};

// Chart tooltip formatters
export const chartTooltipFormatter = (value: any, name: string): [string, string] => {
  let formattedValue: string;
  
  if (name.toLowerCase().includes('revenue') || 
      name.toLowerCase().includes('expense') || 
      name.toLowerCase().includes('cost') ||
      name.toLowerCase().includes('cash')) {
    formattedValue = formatCurrency(value);
  } else if (name.toLowerCase().includes('percent') || 
             name.toLowerCase().includes('rate') ||
             name.toLowerCase().includes('growth')) {
    formattedValue = formatPercentage(value);
  } else {
    formattedValue = formatNumber(value);
  }
  
  return [formattedValue, name];
};

// Chart label formatter
export const chartLabelFormatter = (label: string): string => {
  // If label looks like a date, format it
  const date = new Date(label);
  if (!isNaN(date.getTime())) {
    return formatDate(date, 'short');
  }
  return label;
};

// Axis tick formatter for Y-axis
export const formatYAxisTick = (value: number, domain: [number, number]): string => {
  const [min, max] = domain;
  const range = max - min;
  
  // If dealing with large numbers, use compact format
  if (range > 10000) {
    return formatCurrencyCompact(value);
  } else if (range > 100) {
    return formatCurrency(value);
  } else {
    return value.toString();
  }
};