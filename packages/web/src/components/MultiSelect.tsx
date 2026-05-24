// components/MultiSelect.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { FaChevronDown, FaCheck, FaTimes } from 'react-icons/fa';

export interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface MultiSelectProps {
  options: Option[];
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  search?: boolean;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  maxSelections?: number;
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = 'انتخاب کنید...',
  label,
  error,
  disabled = false,
  search = false,
  className,
  maxSelections,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOptions = options.filter((opt) => value.includes(opt.value));

  const filteredOptions = options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase()) && !value.includes(opt.value),
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: Option) => {
    if (option.disabled) return;

    if (maxSelections && value.length >= maxSelections) {
      return;
    }

    onChange([...value, option.value]);
    setSearchTerm('');
  };

  const handleRemove = (optionValue: string) => {
    onChange(value.filter((v) => v !== optionValue));
  };

  const handleClearAll = () => {
    onChange([]);
  };

  return (
    <div ref={containerRef} className={clsx('transition-all ease-in-out duration-300', className)}>
      {label && <label className="block text-sm font-medium text-neutral-300 mb-1">{label}</label>}

      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={clsx(
            'w-full flex items-center justify-between gap-2 px-3 py-1 rounded border',
            'bg-neutral-900/50 text-right hover:bg-neutral-800/50',
            'focus:outline-none',
            disabled && 'bg-neutral-100 cursor-not-allowed text-neutral-400',
            error ? 'border-red-500' : 'border-neutral-600',
            isOpen && 'border-primary-500/50',
          )}
        >
          <span className="flex-1 overflow-hidden text-ellipsis">
            {selectedOptions.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {selectedOptions.slice(0, 3).map((opt) => (
                  <span
                    key={opt.value}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-primary-500/20 text-primary-300 rounded-md text-xs"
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
                        className="hover:text-white ml-1"
                      >
                        <FaTimes className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </span>
                ))}
                {selectedOptions.length > 3 && (
                  <span className="text-neutral-400 text-xs px-1">
                    +{selectedOptions.length - 3} more
                  </span>
                )}
              </div>
            ) : (
              <span className="truncate block text-left text-neutral-400">{placeholder}</span>
            )}
          </span>

          <div className="flex items-center gap-1">
            {selectedOptions.length > 0 && !disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearAll();
                }}
                className="text-neutral-400 hover:text-red-400 transition-colors"
              >
                <FaTimes className="w-3 h-3" />
              </button>
            )}
            <FaChevronDown
              className={clsx(
                'w-4 h-4 transition-transform text-neutral-300',
                isOpen && 'rotate-180',
              )}
            />
          </div>
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-50 min-w-full mt-1 bg-neutral-800 border border-neutral-400 rounded shadow-lg overflow-hidden">
            {options.length > 5 && search && (
              <div className="p-2 border-b border-neutral-700">
                <input
                  type="text"
                  placeholder="جستجو..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm border border-neutral-600 rounded-md focus:outline-none bg-neutral-700 text-white"
                  dir="rtl"
                />
              </div>
            )}

            {maxSelections && (
              <div className="px-3 py-1.5 border-b border-neutral-700 text-xs text-neutral-400">
                {value.length} / {maxSelections} selected
              </div>
            )}

            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-sm text-neutral-400 text-center">
                  {searchTerm ? 'نتیجه‌ای یافت نشد' : 'گزینه‌ای موجود نیست'}
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option)}
                    disabled={option.disabled || (maxSelections && value.length >= maxSelections)}
                    className={clsx(
                      'w-full flex items-center justify-between text-sm px-3 py-2 text-right transition-colors',
                      'hover:bg-neutral-700',
                      option.disabled && 'opacity-50 cursor-not-allowed bg-neutral-800',
                      maxSelections &&
                        value.length >= maxSelections &&
                        'opacity-50 cursor-not-allowed',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {option.icon && (
                        <span className="shrink-0 text-neutral-400">{option.icon}</span>
                      )}
                      <span className="text-neutral-200">{option.label}</span>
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
