// components/MultiSelect.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { FaChevronDown, FaCheck, FaTimes } from 'react-icons/fa';
import { OrbitProgress } from 'react-loading-indicators';

export interface Option<T extends string | number = string | number> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface MultiSelectProps<T extends string | number> {
  options: Option<T>[];
  value?: T[];
  onChange: (value: T[]) => void;
  placeholder?: string;
  search?: boolean;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  maxSelections?: number;
  isLoading?: boolean;
  externalSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function MultiSelect<T extends string | number>({
  options,
  value = [] as T[],
  onChange,
  placeholder = 'Select...',
  label,
  error,
  disabled = false,
  search = false,
  className,
  maxSelections,
  isLoading = false,
  externalSearch = false,
  searchValue,
  onSearchChange,
}: MultiSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);

  const searchTerm = externalSearch ? (searchValue ?? '') : internalSearch;

  const handleSearchChange = (value: string) => {
    if (externalSearch) {
      onSearchChange?.(value);
    } else {
      setInternalSearch(value);
    }
  };

  const selectedOptions = options.filter((opt) => value.includes(opt.value));

  const filteredOptions = externalSearch
    ? options.filter((opt) => !value.includes(opt.value))
    : options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(searchTerm.toLowerCase()) && !value.includes(opt.value),
      );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        handleSearchChange('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (option: Option<T>) => {
    if (option.disabled) return;

    if (maxSelections && value.length >= maxSelections) return;

    onChange([...value, option.value]);

    handleSearchChange('');
  };

  const handleRemove = (optionValue: T) => {
    onChange(value.filter((v) => v !== optionValue));
  };

  const handleClearAll = () => {
    onChange([]);
  };

  return (
    <div ref={containerRef} className={clsx('transition-all duration-300', className)}>
      {label && <label className="mb-1 block text-xs font-medium text-foreground-muted">{label}</label>}

      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={clsx(
            'w-full flex items-center justify-between gap-2 px-3 py-2 border text-left transition-colors',
            'bg-surface hover:bg-surface-secondary',
            'focus:outline-none',
            disabled && 'bg-surface-secondary cursor-not-allowed text-foreground-muted',
            error ? 'border-red-400' : 'border-border',
            isOpen && 'border-foreground',
          )}
        >
          <span className="flex-1 overflow-hidden text-ellipsis">
            {selectedOptions.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {selectedOptions.slice(0, 3).map((opt) => (
                  <span
                    key={String(opt.value)}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-surface-secondary text-foreground rounded-md text-xs"
                  >
                    {opt.icon && <span className="shrink-0">{opt.icon}</span>}

                    <span className="truncate max-w-[100px]">{opt.label}</span>

                    {!disabled && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(opt.value);
                        }}
                        className="hover:text-foreground ml-1"
                      >
                        <FaTimes className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </span>
                ))}

                {selectedOptions.length > 3 && (
                  <span className="text-foreground-muted text-xs px-1">
                    +{selectedOptions.length - 3} more
                  </span>
                )}
              </div>
            ) : (
              <span className="block text-left text-foreground-muted truncate">{placeholder}</span>
            )}
          </span>

          <div className="flex items-center gap-2">
            {selectedOptions.length > 0 && !disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearAll();
                }}
                className="text-foreground-muted hover:text-red-400"
              >
                <FaTimes className="w-3 h-3" />
              </button>
            )}

            <FaChevronDown
              className={clsx(
                'w-4 h-4 transition-transform text-foreground-muted',
                isOpen && 'rotate-180',
              )}
            />
          </div>
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-50 min-w-full mt-1 border border-border bg-surface shadow-lg overflow-hidden">
            { search && (
              <div className="p-2 border-b border-border">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm border border-border bg-surface text-foreground focus:outline-none focus:border-foreground"
                />
              </div>
            )}

            {maxSelections && (
              <div className="px-3 py-1.5 border-b border-border text-xs text-foreground-muted">
                {value.length} / {maxSelections} selected
              </div>
            )}

            <div className="max-h-60 overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <OrbitProgress color="currentColor" size="medium" />
                </div>
              ) : filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-sm text-foreground-muted text-center">
                  {searchTerm ? 'No results found' : 'No options available'}
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <button
                    key={String(option.value)}
                    type="button"
                    onClick={() => handleSelect(option)}
                    disabled={option.disabled || (!!maxSelections && value.length >= maxSelections)}
                    className={clsx(
                      'w-full flex items-center justify-between text-sm px-3 py-2 text-right transition-colors',
                      'hover:bg-surface-secondary',
                      option.disabled && 'opacity-50 cursor-not-allowed',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {option.icon && (
                        <span className="shrink-0 text-foreground-muted">{option.icon}</span>
                      )}

                      <span className="text-foreground">{option.label}</span>
                    </div>

                    <FaCheck
                      className={clsx(
                        'w-3.5 h-3.5 transition-opacity',
                        value.includes(option.value) ? 'opacity-100 text-primary-500' : 'opacity-0',
                      )}
                    />
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
