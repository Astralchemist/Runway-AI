import React from 'react';
import { Transaction } from './TransactionTable';
import CategoryTag from './CategoryTag';
import { formatCurrency, formatDate } from '../../utils/formatters';

export interface MobileTransactionCardProps {
  transaction: Transaction;
  onClick?: (transaction: Transaction) => void;
  className?: string;
}

const MobileTransactionCard: React.FC<MobileTransactionCardProps> = ({
  transaction,
  onClick,
  className = ''
}) => {
  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success-50 text-success-700 border-success-200';
      case 'pending':
        return 'bg-warning-50 text-warning-700 border-warning-200';
      case 'failed':
        return 'bg-error-50 text-error-700 border-error-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getAmountStyles = (type: string, amount: number) => {
    if (type === 'income' || amount > 0) {
      return 'text-success-600';
    }
    return 'text-error-600';
  };

  const formatAmount = (amount: number, type: string) => {
    const formatted = formatCurrency(Math.abs(amount));
    return type === 'expense' || amount < 0 ? `-${formatted}` : `+${formatted}`;
  };

  return (
    <div 
      className={`
        bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md active:shadow-md
        transition-all duration-200 p-mobile-md space-y-mobile-sm
        ${onClick ? 'cursor-pointer touch-manipulation' : ''}
        ${className}
      `}
      onClick={() => onClick?.(transaction)}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick(transaction);
        }
      }}
    >
      {/* Header Row */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-mobile-base font-medium text-gray-900 truncate">
            {transaction.description}
          </h3>
          {transaction.merchant && (
            <p className="text-mobile-sm text-gray-500 truncate mt-1">
              {transaction.merchant}
            </p>
          )}
        </div>
        <div className="text-right ml-mobile-sm flex-shrink-0">
          <div className={`text-mobile-lg font-semibold ${getAmountStyles(transaction.type, transaction.amount)}`}>
            {formatAmount(transaction.amount, transaction.type)}
          </div>
        </div>
      </div>

      {/* Details Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-mobile-sm">
          <CategoryTag category={transaction.category} size="sm" />
          <span 
            className={`
              inline-flex items-center px-2 py-0.5 rounded text-mobile-xs font-medium border
              ${getStatusStyles(transaction.status)}
            `}
          >
            {transaction.status}
          </span>
        </div>
        <div className="text-mobile-sm text-gray-500 flex-shrink-0">
          {formatDate(transaction.date)}
        </div>
      </div>

      {/* Account Info (if available) */}
      {transaction.account && (
        <div className="pt-mobile-sm border-t border-gray-100">
          <div className="flex items-center text-mobile-sm text-gray-600">
            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            {transaction.account}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileTransactionCard;