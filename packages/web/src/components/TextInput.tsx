import React, { useEffect, useState } from 'react';
import clsx from 'clsx';

type Props = {
  label: string;
  value: string | null | undefined;
  onChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement> | undefined;
  required?: boolean | undefined;
  placeholder?: string | undefined;
  type?: string;
  dynamicLabel?: boolean;
  className?: string;
};

const TextInput = (props: Props) => {
  useEffect(() => {}, []);
  return (
    <div className="relative">
      <label
        htmlFor={props.label}
        className={clsx(
          `text-sm font-medium text-neutral-300 transition-all duration-400 ease-in-out`,
          props.dynamicLabel && 'absolute',
          props.dynamicLabel && !props.value && '-translate-y-1/2 top-1/2 left-4',
          props.value &&
            props.dynamicLabel &&
            '-translate-y-1/2 left-4 bg-primary-600/10 text-white px-2 rounded-full backdrop-blur-3xl',
          props.className,
        )}
      >
        {props.label}
      </label>
      <input
        id={props.label}
        type={props.type}
        value={props.value || ''}
        onChange={props.onChange}
        required={props.required}
        placeholder={props.dynamicLabel ? ' ' : props.placeholder}
        className="w-full px-4 py-1 rounded-lg border border-neutral-600 bg-neutral-900/50 text-white placeholder-neutral-400 focus:outline-none focus:border-primary-500/50"
      />
    </div>
  );
};

export default TextInput;
