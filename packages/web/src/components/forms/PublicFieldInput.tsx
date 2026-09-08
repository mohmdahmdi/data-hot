'use client';

import { Switch } from '@/components/Switch';
import { PublicFormField } from '@/types/forms';

const fieldClass =
  'w-full border border-border px-3 py-2 text-sm placeholder:text-foreground-muted focus:outline-none focus:border-foreground bg-surface';

const PublicFieldInput = ({
  field,
  value,
  onChange,
}: {
  field: PublicFormField;
  value: unknown;
  onChange: (value: unknown) => void;
}) => {
  switch (field.input_type) {
    case 'text_area':
      return (
        <textarea
          className={fieldClass}
          rows={4}
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    case 'select':
      return (
        <select
          className={fieldClass}
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value || undefined)}
        >
          <option value="">Choose...</option>
          {(field.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );

    case 'multiselect': {
      const selected = Array.isArray(value) ? (value as string[]) : [];
      const toggle = (option: string) => {
        onChange(
          selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option],
        );
      };
      return (
        <div className="flex flex-wrap gap-2">
          {(field.options ?? []).map((option) => {
            const active = selected.includes(option);
            return (
              <button
                type="button"
                key={option}
                onClick={() => toggle(option)}
                className={
                  active
                    ? 'border border-foreground bg-foreground px-3 py-1.5 text-xs text-background'
                    : 'border border-border px-3 py-1.5 text-xs text-foreground-muted hover:border-foreground'
                }
              >
                {option}
              </button>
            );
          })}
        </div>
      );
    }

    case 'switch':
      return <Switch value={!!value} onChange={onChange} />;

    case 'volume':
      return (
        <input
          type="number"
          className={fieldClass}
          value={(value as number | string) ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))}
        />
      );

    case 'image':
      return (
        <input
          type="url"
          className={fieldClass}
          placeholder="https://... (image URL)"
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    case 'text':
    default:
      return (
        <input
          type={field.dataType === 'int' || field.dataType === 'float' ? 'number' : 'text'}
          className={fieldClass}
          value={(value as string | number) ?? ''}
          onChange={(e) =>
            onChange(
              field.dataType === 'int' || field.dataType === 'float'
                ? e.target.value === ''
                  ? undefined
                  : Number(e.target.value)
                : e.target.value,
            )
          }
        />
      );
  }
};

export default PublicFieldInput;
