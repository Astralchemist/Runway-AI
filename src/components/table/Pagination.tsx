import React from 'react';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  showPageSizeOptions?: boolean;
  pageSizeOptions?: number[];
  showInfo?: boolean;
  maxVisiblePages?: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  showPageSizeOptions = true,
  pageSizeOptions = [10, 25, 50, 100],
  showInfo = true,
  maxVisiblePages = 5,
  className = ''
}) => {
  const getPageNumbers = (): (number | string)[] => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | string)[] = [];
    const halfVisible = Math.floor(maxVisiblePages / 2);

    if (currentPage <= halfVisible + 1) {
      // Show pages from start
      for (let i = 1; i <= maxVisiblePages - 1; i++) {
        pages.push(i);
      }
      if (totalPages > maxVisiblePages) {
        pages.push('...');
        pages.push(totalPages);
      }
    } else if (currentPage >= totalPages - halfVisible) {
      // Show pages at end
      pages.push(1);
      if (totalPages > maxVisiblePages) {
        pages.push('...');
      }
      for (let i = totalPages - maxVisiblePages + 2; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages around current
      pages.push(1);
      pages.push('...');
      for (let i = currentPage - halfVisible + 1; i <= currentPage + halfVisible - 1; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  const getInfoText = () => {
    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    return `Showing ${start} to ${end} of ${totalItems} results`;
  };

  const buttonClass = (isActive = false, isDisabled = false) => {
    let classes = `
      relative inline-flex items-center px-3 py-2 text-sm font-medium
      border border-gray-300 transition-all duration-200
    `;

    if (isDisabled) {
      classes += ' text-gray-400 cursor-not-allowed bg-gray-50';
    } else if (isActive) {
      classes += ' text-white bg-primary-600 border-primary-600 z-10';
    } else {
      classes += ' text-gray-700 bg-white hover:bg-gray-50 hover:text-primary-600 hover:border-primary-300';
    }

    return classes;
  };

  if (totalPages <= 1) {
    return showInfo ? (
      <div className={`flex items-center justify-between ${className}`}>
        <div className="text-sm text-gray-700">{getInfoText()}</div>
      </div>
    ) : null;
  }

  return (
    <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 ${className}`}>
      {showInfo && (
        <div className="text-sm text-gray-700">
          {getInfoText()}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
        {showPageSizeOptions && onPageSizeChange && (
          <div className="flex items-center space-x-2">
            <label htmlFor="page-size" className="text-sm text-gray-700 whitespace-nowrap">
              Show:
            </label>
            <select
              id="page-size"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="
                border border-gray-300 rounded-md px-3 py-1 text-sm
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                bg-white text-gray-900
              "
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}

        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
          {/* Previous button */}
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`${buttonClass(false, currentPage === 1)} rounded-l-md`}
          >
            <span className="sr-only">Previous</span>
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>

          {/* Page numbers */}
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' && onPageChange(page)}
              disabled={page === '...'}
              className={buttonClass(
                page === currentPage,
                page === '...'
              )}
            >
              {page}
            </button>
          ))}

          {/* Next button */}
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`${buttonClass(false, currentPage === totalPages)} rounded-r-md`}
          >
            <span className="sr-only">Next</span>
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;