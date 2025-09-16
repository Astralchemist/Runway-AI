import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface DropdownOption {
  id: string;
  label: string;
  value: any;
  icon?: React.ReactNode;
  disabled?: boolean;
  description?: string;
  divider?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  options: DropdownOption[];
  onSelect: (option: DropdownOption) => void;
  placement?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  className?: string;
  disabled?: boolean;
  maxHeight?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  ariaLabel?: string;
  id?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  options,
  onSelect,
  placement = 'bottom-left',
  className = '',
  disabled = false,
  maxHeight = '300px',
  searchable = false,
  searchPlaceholder = 'Search...',
  emptyText = 'No options found',
  ariaLabel,
  id
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const dropdownId = id || `dropdown-${Math.random().toString(36).substr(2, 9)}`;

  const filteredOptions = searchable 
    ? options.filter(option => 
        option.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        option.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

  const selectableOptions = filteredOptions.filter(option => !option.disabled && !option.divider);
  const activeDescendant = focusedIndex >= 0 ? `${dropdownId}-option-${selectableOptions[focusedIndex]?.id}` : undefined;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const scrollX = window.pageXOffset;
      const scrollY = window.pageYOffset;
      
      let top = 0;
      let left = 0;

      switch (placement) {
        case 'bottom-left':
          top = triggerRect.bottom + scrollY + 8;
          left = triggerRect.left + scrollX;
          break;
        case 'bottom-right':
          top = triggerRect.bottom + scrollY + 8;
          left = triggerRect.right + scrollX;
          break;
        case 'top-left':
          top = triggerRect.top + scrollY - 8;
          left = triggerRect.left + scrollX;
          break;
        case 'top-right':
          top = triggerRect.top + scrollY - 8;
          left = triggerRect.right + scrollX;
          break;
      }

      setDropdownPosition({ top, left });
    }
  }, [isOpen, placement]);

  useEffect(() => {
    if (isOpen) {
      if (searchable && searchRef.current) {
        searchRef.current.focus();
      } else {
        // Focus the dropdown for keyboard navigation
        dropdownRef.current?.focus();
      }
    }
  }, [isOpen, searchable]);

  // Reset focused index when options change
  useEffect(() => {
    if (focusedIndex >= selectableOptions.length) {
      setFocusedIndex(selectableOptions.length > 0 ? 0 : -1);
    }
  }, [selectableOptions.length, focusedIndex]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else {
          setFocusedIndex(prev => 
            prev < selectableOptions.length - 1 ? prev + 1 : 0
          );
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(selectableOptions.length - 1);
        } else {
          setFocusedIndex(prev => 
            prev > 0 ? prev - 1 : selectableOptions.length - 1
          );
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else if (focusedIndex >= 0 && selectableOptions[focusedIndex]) {
          handleSelect(selectableOptions[focusedIndex]);
        }
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
        }
        break;
      case 'Home':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(0);
        }
        break;
      case 'End':
        if (isOpen) {
          event.preventDefault();
          setFocusedIndex(selectableOptions.length - 1);
        }
        break;
    }
  };

  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) return;
    onSelect(option);
    setIsOpen(false);
    setSearchQuery('');
    setFocusedIndex(-1);
  };

  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
    setFocusedIndex(-1);
  };

  const getPlacementClasses = () => {
    switch (placement) {
      case 'bottom-right':
        return 'origin-top-right';
      case 'top-left':
        return 'origin-bottom-left';
      case 'top-right':
        return 'origin-bottom-right';
      default:
        return 'origin-top-left';
    }
  };

  return (
    <>
      <div
        ref={triggerRef}
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className={`inline-block ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        tabIndex={disabled ? -1 : 0}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        aria-activedescendant={activeDescendant}
        aria-label={ariaLabel}
      >
        {trigger}
      </div>

      {isOpen && createPortal(
        <div
          ref={dropdownRef}
          className={`
            absolute z-dropdown min-w-48 sm:min-w-56 bg-white rounded-lg shadow-dropdown border border-gray-200
            transform transition-all duration-200 ease-out
            ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
            ${getPlacementClasses()}
            ${className}
          `}
          style={{
            top: `${dropdownPosition.top}px`,
            left: `${dropdownPosition.left}px`,
            maxHeight,
            ...(placement.includes('right') ? { transform: 'translateX(-100%)' } : {}),
            ...(placement.includes('top') ? { transform: 'translateY(-100%)' } : {})
          }}
          role="listbox"
          id={dropdownId}
          tabIndex={-1}
          aria-label={ariaLabel || 'Options list'}
        >
          {searchable && (
            <div className="p-3 border-b border-gray-100">
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                role="searchbox"
                aria-autocomplete="list"
                aria-controls={dropdownId}
                className="
                  w-full px-3 py-2 text-sm border border-gray-200 rounded-md
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                "
              />
            </div>
          )}

          <div className="py-1 overflow-y-auto" style={{ maxHeight: searchable ? `calc(${maxHeight} - 60px)` : maxHeight }}>
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                {emptyText}
              </div>
            ) : (
              filteredOptions.map((option, index) => {
                if (option.divider) {
                  return <div key={option.id} className="border-t border-gray-100 my-1" />;
                }

                const selectableIndex = selectableOptions.indexOf(option);
                const isFocused = selectableIndex === focusedIndex;

                return (
                  <div
                    key={option.id}
                    onClick={() => handleSelect(option)}
                    className={`
                      px-mobile-md sm:px-4 py-mobile-lg sm:py-3 cursor-pointer transition-colors duration-150
                      flex items-center space-x-mobile-sm sm:space-x-3
                      min-h-touch-target touch-manipulation
                      ${option.disabled 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : isFocused 
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-50 active:bg-gray-100'
                      }
                    `}
                    role="option"
                    id={`${dropdownId}-option-${option.id}`}
                    aria-selected={isFocused}
                    aria-disabled={option.disabled || undefined}
                  >
                    {option.icon && (
                      <div className="flex-shrink-0 w-4 h-4">
                        {option.icon}
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="text-mobile-sm sm:text-sm font-medium">
                        {option.label}
                      </div>
                      {option.description && (
                        <div className="text-mobile-xs sm:text-xs text-gray-500 mt-1">
                          {option.description}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default Dropdown;