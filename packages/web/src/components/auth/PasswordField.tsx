import { useState } from 'react';
import { FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';
import FieldError from './FieldError';

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  icon?: React.ReactNode;
};

export default function PasswordField({
  label,
  value,
  onChange,
  error,
  placeholder = '••••••••',
  icon = <FaLock />,
}: Props) {
  const [visible, setVisible] = useState(false);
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
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white placeholder:text-neutral-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="text-neutral-500 hover:text-neutral-300 transition-colors"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <FaEyeSlash size={13} /> : <FaEye size={13} />}
        </button>
      </div>
      <FieldError message={error} />
    </div>
  );
}
