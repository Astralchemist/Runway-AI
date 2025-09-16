import React, { useState, useMemo } from 'react';
import Table, { TableColumn } from './Table';
import Pagination from './Pagination';
import CategoryTag from './CategoryTag';
import MobileTransactionCard from './MobileTransactionCard';
import Input from '../forms/Input';
import Button from '../forms/Button';
import { formatCurrency, formatDate } from '../../utils/formatters';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  status: 'pending' | 'completed' | 'failed';
  account?: string;
  merchant?: string;
}

export interface TransactionTableProps {
  transactions: Transaction[];
  loading?: boolean;
  onTransactionClick?: (transaction: Transaction) => void;
  className?: string;
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  loading = false,
  onTransactionClick,
  className = ''
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'failed'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [sortBy, setSortBy] = useState<string>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction => {
      const matchesSearch = !searchTerm || 
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.merchant?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = !categoryFilter || transaction.category === categoryFilter;
      const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
      const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesType && matchesStatus;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      let aValue = (a as any)[sortBy];
      let bValue = (b as any)[sortBy];
      
      // Handle different data types
      if (sortBy === 'date') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [transactions, searchTerm, categoryFilter, typeFilter, statusFilter, sortBy, sortDirection]);

  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredAndSortedTransactions.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedTransactions, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredAndSortedTransactions.length / pageSize);
  const uniqueCategories = useMemo(() => 
    [...new Set(transactions.map(t => t.category))].sort(),
    [transactions]
  );

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setTypeFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return (
          <div className="w-2 h-2 bg-success-500 rounded-full" title="Completed" />
        );
      case 'pending':
        return (
          <div className="w-2 h-2 bg-warning-500 rounded-full" title="Pending" />
        );
      case 'failed':
        return (
          <div className="w-2 h-2 bg-error-500 rounded-full" title="Failed" />
        );
      default:
        return null;
    }
  };

  const columns: TableColumn<Transaction>[] = [
    {
      key: 'status',
      label: '',
      width: '50px',
      align: 'center',
      render: (_, row) => getStatusIcon(row.status)
    },
    {
      key: 'date',
      label: 'Date',
      width: '120px',
      sortable: true,
      render: (value) => (
        <div className="text-gray-900 font-medium">
          {formatDate(new Date(value), 'short')}
        </div>
      )
    },
    {
      key: 'description',
      label: 'Description',
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="text-gray-900 font-medium">{value}</div>
          {row.merchant && (
            <div className="text-gray-500 text-sm">{row.merchant}</div>
          )}
        </div>
      )
    },
    {
      key: 'category',
      label: 'Category',
      width: '140px',
      sortable: true,
      render: (value) => <CategoryTag category={value} size="sm" />
    },
    {
      key: 'amount',
      label: 'Amount',
      width: '120px',
      align: 'right',
      sortable: true,
      render: (value, row) => (
        <div className={`font-semibold ${
          row.type === 'income' ? 'text-success-600' : 'text-gray-900'
        }`}>
          {row.type === 'income' ? '+' : '-'}{formatCurrency(Math.abs(value))}
        </div>
      )
    },
    {
      key: 'account',
      label: 'Account',
      width: '120px',
      render: (value) => value && (
        <div className="text-gray-600 text-sm">{value}</div>
      )
    }
  ];

  const hasActiveFilters = searchTerm || categoryFilter || typeFilter !== 'all' || statusFilter !== 'all';

  return (
    <div className={`space-y-mobile-md sm:space-y-6 ${className}`}>
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-card border border-gray-100 p-mobile-md sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-mobile-sm sm:space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-mobile-sm sm:gap-4">
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-mobile-md sm:px-4 min-h-touch-target h-touch-target text-mobile-sm sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 touch-manipulation"
            >
              <option value="">All Categories</option>
              {uniqueCategories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-mobile-md sm:px-4 min-h-touch-target h-touch-target text-mobile-sm sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 touch-manipulation"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-mobile-md sm:px-4 min-h-touch-target h-touch-target text-mobile-sm sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 touch-manipulation"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          
          {hasActiveFilters && (
            <Button variant="outline" onClick={clearFilters} size="sm">
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block">
        <Table
          data={paginatedTransactions}
          columns={columns}
          loading={loading}
          striped={true}
          hoverable={true}
          sorting={{
            sortBy,
            sortDirection,
            onSort: handleSort
          }}
          onRowClick={onTransactionClick}
          emptyState={
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {hasActiveFilters ? 'No matching transactions' : 'No transactions found'}
              </h3>
              <p className="text-gray-500 mb-4">
                {hasActiveFilters 
                  ? 'Try adjusting your filters to see more results.'
                  : 'Transactions will appear here once you start adding them.'
                }
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              )}
            </div>
          }
        />
      </div>

      {/* Mobile Card Layout */}
      <div className="sm:hidden">
        {loading ? (
          <div className="space-y-mobile-sm">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-mobile-md animate-pulse">
                <div className="flex justify-between items-start mb-mobile-sm">
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-5 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    <div className="h-6 bg-gray-200 rounded w-12"></div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : paginatedTransactions.length === 0 ? (
          <div className="text-center py-mobile-xl bg-white rounded-xl border border-gray-200">
            <div className="w-16 h-16 mx-auto mb-mobile-md text-gray-300">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-mobile-lg font-medium text-gray-900 mb-2">
              {hasActiveFilters ? 'No matching transactions' : 'No transactions found'}
            </h3>
            <p className="text-mobile-sm text-gray-500 mb-mobile-md px-mobile-md">
              {hasActiveFilters 
                ? 'Try adjusting your filters to see more results.'
                : 'Transactions will appear here once you start adding them.'
              }
            </p>
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters} size="sm">
                Clear all filters
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-mobile-sm">
            {paginatedTransactions.map(transaction => (
              <MobileTransactionCard
                key={transaction.id}
                transaction={transaction}
                onClick={onTransactionClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="bg-white rounded-xl shadow-card border border-gray-100 p-mobile-md sm:p-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredAndSortedTransactions.length}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            showInfo={true}
            showPageSizeOptions={true}
            pageSizeOptions={[10, 25, 50, 100]}
          />
        </div>
      )}
    </div>
  );
};

export default TransactionTable;