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
      {label && <label className="mb-1 block text-xs font-medium text-gray-600">{label}</label>}

      <div className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={clsx(
            'w-full flex items-center justify-between gap-2 px-3 py-2 border text-left transition-colors',
            'bg-white hover:bg-gray-50',
            'focus:outline-none',
            disabled && 'bg-gray-100 cursor-not-allowed text-gray-400',
            error ? 'border-red-400' : 'border-gray-300',
            isOpen && 'border-black',
          )}
        >
          <span
            className={clsx(
              'flex-1 overflow-hidden text-ellipsis',
              !selectedOption && 'text-gray-400',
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
              'w-3.5 h-3.5 transition-transform text-gray-400',
              isOpen && 'rotate-180',
            )}
          />
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-50 min-w-full mt-1 border border-gray-300 bg-white shadow-lg overflow-hidden">
            {options.length > 2 && search && (
              <div className="border-b border-gray-200 p-2">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:border-black"
                />
              </div>
            )}

            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-center text-sm text-gray-400">No results found</div>
              ) : (
                filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option)}
                    disabled={option.disabled}
                    className={clsx(
                      'min-w-full flex items-center justify-between text-sm px-3 py-2 text-left transition-colors whitespace-nowrap',
                      'hover:bg-gray-50',
                      option.disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
                      value === option.value && 'bg-black text-white hover:bg-black',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {option.icon}
                      <span>{option.label}</span>
                    </div>
                    {value === option.value && <FaCheck className="ml-2 w-3.5 h-3.5" />}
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
