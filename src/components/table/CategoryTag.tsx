import React from 'react';

export interface CategoryTagProps {
  category: string;
  variant?: 'default' | 'outlined' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const categoryColors: { [key: string]: string } = {
  // Income categories
  'salary': 'bg-success-100 text-success-800 border-success-200',
  'freelance': 'bg-success-100 text-success-800 border-success-200',
  'investment': 'bg-primary-100 text-primary-800 border-primary-200',
  'dividend': 'bg-primary-100 text-primary-800 border-primary-200',
  'bonus': 'bg-success-100 text-success-800 border-success-200',
  'refund': 'bg-gray-100 text-gray-800 border-gray-200',
  
  // Expense categories
  'food': 'bg-orange-100 text-orange-800 border-orange-200',
  'groceries': 'bg-orange-100 text-orange-800 border-orange-200',
  'restaurant': 'bg-red-100 text-red-800 border-red-200',
  'transport': 'bg-blue-100 text-blue-800 border-blue-200',
  'gas': 'bg-blue-100 text-blue-800 border-blue-200',
  'parking': 'bg-blue-100 text-blue-800 border-blue-200',
  'utilities': 'bg-purple-100 text-purple-800 border-purple-200',
  'rent': 'bg-purple-100 text-purple-800 border-purple-200',
  'mortgage': 'bg-purple-100 text-purple-800 border-purple-200',
  'insurance': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'healthcare': 'bg-pink-100 text-pink-800 border-pink-200',
  'entertainment': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'shopping': 'bg-teal-100 text-teal-800 border-teal-200',
  'education': 'bg-cyan-100 text-cyan-800 border-cyan-200',
  'subscription': 'bg-violet-100 text-violet-800 border-violet-200',
  'travel': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'misc': 'bg-gray-100 text-gray-800 border-gray-200',
  'other': 'bg-gray-100 text-gray-800 border-gray-200',
  
  // Default fallback
  'default': 'bg-gray-100 text-gray-800 border-gray-200'
};

const CategoryTag: React.FC<CategoryTagProps> = ({
  category,
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const normalizedCategory = category.toLowerCase().replace(/\s+/g, '');
  const colorClass = categoryColors[normalizedCategory] || categoryColors.default;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  };

  const getTagClasses = () => {
    let classes = `
      inline-flex items-center font-medium rounded-full transition-colors duration-200
      ${sizeClasses[size]}
    `;

    switch (variant) {
      case 'outlined':
        classes += ` border bg-transparent ${colorClass.replace('bg-', 'border-').replace('text-', 'text-')}`;
        break;
      case 'subtle':
        classes += ` ${colorClass} opacity-75`;
        break;
      default:
        classes += ` ${colorClass}`;
    }

    return classes + ' ' + className;
  };

  const formatCategory = (cat: string) => {
    return cat
      .split(/[-_\s]/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  return (
    <span className={getTagClasses()}>
      {formatCategory(category)}
    </span>
  );
};

export default CategoryTag;