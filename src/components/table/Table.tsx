import React, { useState } from 'react';

export interface TableColumn<T = any> {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  className?: string;
}

export interface TableProps<T = any> {
  data: T[];
  columns: TableColumn<T>[];
  loading?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
  };
  sorting?: {
    sortBy: string | null;
    sortDirection: 'asc' | 'desc';
    onSort: (column: string) => void;
  };
  emptyState?: React.ReactNode;
  className?: string;
  rowClassName?: (row: T, index: number) => string;
  onRowClick?: (row: T, index: number) => void;
  caption?: string;
  ariaLabel?: string;
  id?: string;
}

const TableSkeleton: React.FC<{ columns: number; rows?: number }> = ({ columns, rows = 5 }) => {
  return (
    <div className="animate-pulse">
      {/* Header skeleton */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, i) => (
            <div key={i} className="h-4 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
      
      {/* Row skeletons */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="border-b border-gray-200 px-6 py-4">
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={colIndex} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const EmptyState: React.FC = () => (
  <div className="text-center py-12">
    <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">No data available</h3>
    <p className="text-gray-500">There are no records to display at the moment.</p>
  </div>
);

const SortIcon: React.FC<{ direction?: 'asc' | 'desc' | null }> = ({ direction }) => {
  return (
    <div className="ml-2 flex flex-col">
      <svg 
        className={`w-3 h-3 ${direction === 'asc' ? 'text-primary-600' : 'text-gray-400'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
      </svg>
      <svg 
        className={`w-3 h-3 -mt-1 ${direction === 'desc' ? 'text-primary-600' : 'text-gray-400'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20"
      >
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    </div>
  );
};

function Table<T = any>({
  data,
  columns,
  loading = false,
  striped = true,
  hoverable = true,
  // pagination,
  sorting,
  emptyState,
  className = '',
  rowClassName,
  onRowClick,
  caption,
  ariaLabel,
  id
}: TableProps<T>) {
  const [announceMessage, setAnnounceMessage] = useState('');
  const tableId = id || `table-${Math.random().toString(36).substr(2, 9)}`;
  const getSortDirection = (columnKey: string): 'asc' | 'desc' | null => {
    if (sorting?.sortBy === columnKey) {
      return sorting.sortDirection;
    }
    return null;
  };

  const getSortAriaSort = (columnKey: string): 'ascending' | 'descending' | 'none' => {
    const direction = getSortDirection(columnKey);
    if (direction === 'asc') return 'ascending';
    if (direction === 'desc') return 'descending';
    return 'none';
  };

  const handleSort = (columnKey: string, columnLabel: string) => {
    if (sorting) {
      sorting.onSort(columnKey);
      const currentDirection = getSortDirection(columnKey);
      const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
      setAnnounceMessage(`Table sorted by ${columnLabel} in ${newDirection}ending order`);
      // Clear message after announcement
      setTimeout(() => setAnnounceMessage(''), 1000);
    }
  };

  const handleRowClick = (row: T, index: number, event: React.KeyboardEvent | React.MouseEvent) => {
    if (onRowClick) {
      if ('key' in event) {
        // Keyboard event
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onRowClick(row, index);
        }
      } else {
        // Mouse event
        onRowClick(row, index);
      }
    }
  };

  const getRowClasses = (row: T, index: number) => {
    let classes = 'border-b border-gray-200 transition-colors duration-200';
    
    if (striped && index % 2 === 0) {
      classes += ' bg-gray-50';
    }
    
    if (hoverable) {
      classes += ' hover:bg-primary-50';
    }
    
    if (onRowClick) {
      classes += ' cursor-pointer';
    }
    
    if (rowClassName) {
      classes += ' ' + rowClassName(row, index);
    }
    
    return classes;
  };

  const getCellContent = (column: TableColumn<T>, row: T, index: number) => {
    const value = (row as any)[column.key];
    
    if (column.render) {
      return column.render(value, row, index);
    }
    
    return value;
  };

  const getAlignmentClass = (align?: string) => {
    switch (align) {
      case 'center':
        return 'text-center';
      case 'right':
        return 'text-right';
      default:
        return 'text-left';
    }
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden ${className}`}>
        <TableSkeleton columns={columns.length} />
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className={`bg-white rounded-xl shadow-card border border-gray-100 ${className}`}>
        {emptyState || <EmptyState />}
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden ${className}`}>
      {/* Desktop Table */}
      {/* Announcements for screen readers */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announceMessage}
      </div>
      
      <div className="hidden md:block overflow-x-auto">
        <table 
          className="min-w-full" 
          id={tableId}
          aria-label={ariaLabel || caption || 'Data table'}
          role={onRowClick ? 'grid' : 'table'}
        >
          {caption && (
            <caption className="px-6 py-4 text-left text-sm text-gray-500 font-medium">
              {caption}
            </caption>
          )}
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`
                    px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider
                    ${getAlignmentClass(column.align)}
                    ${column.sortable && sorting ? 'cursor-pointer hover:bg-gray-100 select-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset' : ''}
                    ${column.className || ''}
                  `}
                  style={{ width: column.width }}
                  scope="col"
                  aria-sort={column.sortable && sorting ? getSortAriaSort(column.key) : undefined}
                  tabIndex={column.sortable && sorting ? 0 : undefined}
                  role={column.sortable && sorting ? 'columnheader button' : 'columnheader'}
                  onClick={() => column.sortable && handleSort(column.key, column.label)}
                  onKeyDown={(e) => {
                    if (column.sortable && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleSort(column.key, column.label);
                    }
                  }}
                  aria-label={column.sortable && sorting ? 
                    `${column.label}, sortable column, currently ${getSortAriaSort(column.key)}` : 
                    column.label
                  }
                >
                  <div className="flex items-center">
                    {column.label}
                    {column.sortable && sorting && (
                      <SortIcon direction={getSortDirection(column.key)} />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr
                key={index}
                className={getRowClasses(row, index)}
                onClick={(e) => handleRowClick(row, index, e)}
                onKeyDown={(e) => handleRowClick(row, index, e)}
                tabIndex={onRowClick ? 0 : undefined}
                role={onRowClick ? 'button' : undefined}
                aria-label={onRowClick ? `Row ${index + 1}, click to select` : undefined}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`
                      px-6 py-4 whitespace-nowrap text-sm
                      ${getAlignmentClass(column.align)}
                      ${column.className || ''}
                    `}
                  >
                    {getCellContent(column, row, index)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="md:hidden">
        {data.map((row, index) => (
          <div
            key={index}
            className={`
              p-6 border-b border-gray-200 last:border-b-0 transition-colors duration-200
              ${hoverable ? 'hover:bg-gray-50' : ''}
              ${onRowClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset' : ''}
            `}
            onClick={(e) => handleRowClick(row, index, e)}
            onKeyDown={(e) => handleRowClick(row, index, e)}
            tabIndex={onRowClick ? 0 : undefined}
            role={onRowClick ? 'button' : 'article'}
            aria-label={onRowClick ? `Card ${index + 1}, click to select` : `Data card ${index + 1}`}
          >
            <div className="space-y-3">
              {columns.map((column) => (
                <div key={column.key} className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500 min-w-0 flex-1 mr-4">
                    {column.label}:
                  </span>
                  <span className={`text-sm text-gray-900 ${getAlignmentClass(column.align)}`}>
                    {getCellContent(column, row, index)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Table;