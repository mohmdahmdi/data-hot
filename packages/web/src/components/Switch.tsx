'use client';

import clsx from 'clsx';

interface SwitchProps {
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'w-8 h-4',
  md: 'w-11 h-5',
  lg: 'w-14 h-7',
};

const knobSizeClasses = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-6 h-6',
};

const translateClasses = {
  sm: 'translate-x-4',
  md: 'translate-x-6',
  lg: 'translate-x-7',
};

export function Switch({
  value,
  onChange,
  disabled = false,
  className,
  size = 'md',
}: SwitchProps) {
  const handleToggle = () => {
    if (disabled) return;
    onChange(!value);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={disabled}
      className={clsx(
        'relative rounded-full transition-all duration-200',
        sizeClasses[size],
        value ? 'bg-primary-500' : 'bg-neutral-600',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'cursor-pointer',
        className,
      )}
    >
      <span
        className={clsx(
          'absolute top-0.5 left-0.5 bg-white rounded-full transition-transform duration-200',
          knobSizeClasses[size],
          value && translateClasses[size],
        )}
      />
    </button>
  );
}