import React from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionText,
  actionHref,
  onAction,
  className = ''
}) => {
  const defaultIcon = (
    <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-6">
      <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    </div>
  );

  return (
    <div className={`max-w-sm mx-auto text-center py-12 ${className}`}>
      {icon || defaultIcon}
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2 leading-tight">
        {title}
      </h3>
      
      <p className="text-base text-slate-600 mb-6 leading-relaxed">
        {description}
      </p>
      
      {(actionText && (actionHref || onAction)) && (
        <div>
          {actionHref ? (
            <Link
              to={actionHref}
              className="px-4 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out inline-block"
            >
              {actionText}
            </Link>
          ) : (
            <button
              onClick={onAction}
              className="px-4 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 ease-out"
            >
              {actionText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
