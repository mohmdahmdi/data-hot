'use client';

import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { FaChevronDown, FaCheck } from 'react-icons/fa';

export interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface SingleSelectProps {
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  search?: boolean;
  label?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function SingleSelect({
  options,
  value,
  onChange,
  placeholder = 'انتخاب کنید...',
  label,
  error,
  disabled = false,
  search = false,
  className,
}: SingleSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase()),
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
    onChange(option.value);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div ref={containerRef} className={clsx('transition-all ease-in-out duration-300', className)}>
      {label && (
        <label className={clsx('block text-sm font-medium text-neutral-300 mb-1')}>{label}</label>
      )}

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
          <span
            className={clsx(
              'flex-1 overflow-hidden text-ellipsis',
              !selectedOption && 'text-neutral-400',
            )}
          >
            {selectedOption ? (
              <div className="flex items-center gap-2">
                {selectedOption.icon && <span className="shrink-0">{selectedOption.icon}</span>}
                <span className="truncate">{selectedOption.label}</span>
              </div>
            ) : (
              <span className="truncate block text-left">{placeholder}</span>
            )}
          </span>
          <FaChevronDown
            className={clsx(
              'w-4 h-4 transition-transform text-neutral-300',
              isOpen && 'rotate-180',
            )}
          />
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-50 min-w-full mt-1 bg-neutral-800 border border-neutral-400 rounded shadow-lg overflow-hidden">
            {options.length > 2 && search && (
              <div className="p-2 border-b border-neutral-400">
                <input
                  type="text"
                  placeholder="جستجو..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm border border-neutral-500 rounded-md focus:outline-none"
                  dir="rtl"
                />
              </div>
            )}

            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-sm text-neutral-100 text-center">
                  نتیجه‌ای یافت نشد
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option)}
                    disabled={option.disabled}
                    className={clsx(
                      'min-w-full flex items-center justify-between text-sm px-3 py-2 text-right transition-colors whitespace-nowrap',
                      'hover:bg-neutral-500',
                      option.disabled && 'opacity-50 cursor-not-allowed bg-neutral-400',
                      value === option.value && 'bg-neutral-700 text-primary-700',
                    )}
                  >
                    <div className="flex items-center gap-5">
                      {option.icon}
                      <span>{option.label}</span>
                    </div>
                    {value === option.value && (
                      <FaCheck className="w-4 h-4 text-primary-500 ml-2" />
                    )}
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
