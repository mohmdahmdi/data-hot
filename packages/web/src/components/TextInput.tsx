import React from 'react';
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
  return (
    <div className={clsx('flex flex-col', props.className)}>
      <label htmlFor={props.label} className="mb-1 text-xs font-medium text-foreground-muted">
        {props.label}
        {props.required && <span className="ml-0.5 text-foreground-muted">*</span>}
      </label>
      <input
        id={props.label}
        type={props.type}
        value={props.value || ''}
        onChange={props.onChange}
        required={props.required}
        placeholder={props.placeholder}
        className="w-full border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-foreground"
      />
    </div>
  );
};

export default TextInput;
