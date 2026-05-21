// components/Search.tsx
'use client';

import { useRef, useEffect } from 'react';
import clsx from 'clsx';
import { FaTimes } from 'react-icons/fa';

interface SearchProps {
  value: string;
  setValue: (val: string) => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
}

export function Search({
  value,
  setValue,
  placeholder = 'Search...',
  className,
  debounceMs = 1000,
}: SearchProps) {
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (newValue: string) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setValue(newValue);
    }, debounceMs);
  };

  const handleClear = () => {
    setValue('');
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== value) {
      inputRef.current.value = value;
    }
  }, [value]);

  return (
    <div className={clsx('relative w-full', className)}>
      <input
        ref={inputRef}
        type="text"
        defaultValue={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          'w-full px-10 py-1 rounded-lg border',
          'bg-neutral-600 text-neutral-100',
          'placeholder:text-neutral-300',
          'border-neutral-500 hover:border-primary-500/50',
          'focus:outline-none focus:border-primary-500/50',
          'transition-all duration-200',
        )}
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          <FaTimes className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}