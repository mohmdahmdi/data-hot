'use client';

import { useRef } from 'react';
import clsx from 'clsx';
import { FaTimes } from 'react-icons/fa';

interface ParamsSearchInputProps {
  placeholder?: string;
  className?: string;
  debounceMs?: number;
  value: string;
  setValue: (val: string) => void;
}

export function Search({
  placeholder = 'Search...',
  className,
  debounceMs = 300,
  value,
  setValue,
}: ParamsSearchInputProps) {
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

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
  };

  return (
    <div className={clsx('relative w-full', className)}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          'w-full px-10 py-1 rounded-lg border',
          'bg-neutral-600 text-neutral-100',
          'placeholder:text-neutral-300',
          'border-neutral-500 hover:border-primary-500/50',
          'focus:outline-none focus:border-primary-500/50 ',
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
