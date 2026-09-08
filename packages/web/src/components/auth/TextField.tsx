import FieldError from './FieldError';

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  icon: React.ReactNode;
};

export default function TextField({
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  icon,
}: Props) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] tracking-widest text-neutral-400">
        {label.toUpperCase()}
      </label>
      <div
        className={`flex items-center gap-x-2 rounded-lg border bg-surface/5 px-3 py-2.5 transition-colors focus-within:border-white/60 ${
          error ? 'border-red-500/60' : 'border-white/10'
        }`}
      >
        <span className="text-neutral-500 text-sm">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white placeholder:text-neutral-600 focus:outline-none"
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}
