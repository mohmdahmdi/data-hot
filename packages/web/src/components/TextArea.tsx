import React, { useEffect, useState } from 'react';
import clsx from 'clsx';

type Props = {
  label: string;
  value: string | null | undefined;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  dynamicLabel?: boolean;
  maxLength?: number;
  disabled?: boolean;
  error?: string;
  className?: string;
};

const TextArea = (props: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(props.value || '');

  useEffect(() => {
    if (props.value !== undefined && props.value !== internalValue) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInternalValue(props.value || '');
    }
  }, [props.value]);

  const hasValue = internalValue.length > 0 || isFocused;

  return (
    <div className={clsx('relative w-full', props.className)}>
      <label
        htmlFor={props.label}
        className={clsx(
          `text-sm font-medium text-neutral-300 transition-all duration-200 ease-in-out pointer-events-none`,
          props.dynamicLabel && 'absolute z-10',
          props.dynamicLabel && !hasValue && 'top-3 left-3',
          props.dynamicLabel && hasValue &&
            '-top-2 left-3 bg-primary-600/20 text-primary-400 px-2 rounded-full backdrop-blur-sm text-xs',
        )}
      >
        {props.label}
        {props.required && <span className="text-red-500 mr-1">*</span>}
      </label>

      <textarea
        id={props.label}
        value={internalValue}
        onChange={(e) => {
          setInternalValue(e.target.value);
          props.onChange(e);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={props.required}
        disabled={props.disabled}
        maxLength={props.maxLength}
        rows={props.rows || 4}
        placeholder={props.dynamicLabel ? ' ' : props.placeholder}
        className={clsx(
          'w-full px-4 py-2 rounded-lg border transition-all duration-200',
          'bg-neutral-900/50 text-white placeholder-neutral-500',
          'focus:outline-none  focus:border-primary-500/50',
          'resize-y min-h-[80px]',
          props.disabled && 'opacity-50 cursor-not-allowed bg-neutral-800',
          props.error
            ? 'border-red-500 focus:border-red-500'
            : 'border-neutral-600 focus:border-primary-500',
          props.dynamicLabel && 'pt-3 pb-2',
        )}
      />

      {/* Character counter */}
      {props.maxLength && (
        <div className="text-right text-xs text-neutral-500 mt-1">
          {internalValue.length} / {props.maxLength}
        </div>
      )}

      {/* Error message */}
      {props.error && (
        <p className="mt-1 text-sm text-red-500">{props.error}</p>
      )}
    </div>
  );
};

export default TextArea;