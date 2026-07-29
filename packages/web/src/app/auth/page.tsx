'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FaFire,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaUser,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';
import { OrbitProgress } from 'react-loading-indicators';
import { CornerMarks, Diamond } from '@/components/decorative/decorative';
import { login, register } from '@/services/authService';
import { successMessage } from '@/utils/toasts';

type Mode = 'login' | 'register';

type FormState = {
  email: string;
  username: string;
  password: string;
  confirmation: string;
};

const EMPTY_FORM: FormState = { email: '', username: '', password: '', confirmation: '' };

// Deterministic, gently drifting background nodes — a "data converging" motif.
// Fixed coordinates (not random) so server/client render match and there's no hydration flicker.
const PARTICLES = [
  { x: '12%', y: '18%', size: 3, delay: 0 },
  { x: '22%', y: '62%', size: 2, delay: 0.4 },
  { x: '8%', y: '80%', size: 4, delay: 0.8 },
  { x: '85%', y: '22%', size: 3, delay: 0.2 },
  { x: '92%', y: '55%', size: 2, delay: 0.6 },
  { x: '78%', y: '78%', size: 4, delay: 1.0 },
  { x: '45%', y: '10%', size: 2, delay: 0.3 },
  { x: '55%', y: '90%', size: 3, delay: 0.7 },
  { x: '15%', y: '40%', size: 2, delay: 1.2 },
  { x: '88%', y: '38%', size: 3, delay: 0.9 },
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-red-400">{message}</p>;
}

function PasswordField({
  label,
  value,
  onChange,
  error,
  icon = <FaLock />,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  icon?: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label className="mb-1.5 block text-[11px] tracking-widest text-neutral-400">
        {label.toUpperCase()}
      </label>
      <div
        className={`flex items-center gap-x-2 rounded-lg border bg-white/5 px-3 py-2.5 transition-colors focus-within:border-primary-400/60 ${
          error ? 'border-red-500/60' : 'border-white/10'
        }`}
      >
        <span className="text-neutral-500 text-sm">{icon}</span>
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="••••••••"
          className="w-full bg-transparent text-sm text-white placeholder:text-neutral-600 focus:outline-none"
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

function TextField({
  label,
  value,
  onChange,
  error,
  type = 'text',
  icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] tracking-widest text-neutral-400">
        {label.toUpperCase()}
      </label>
      <div
        className={`flex items-center gap-x-2 rounded-lg border bg-white/5 px-3 py-2.5 transition-colors focus-within:border-primary-400/60 ${
          error ? 'border-red-500/60' : 'border-white/10'
        }`}
      >
        <span className="text-neutral-500 text-sm">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-white placeholder:text-neutral-600 focus:outline-none"
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

export default function AuthPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const reduceMotion = useReducedMotion();

  const [mode, setMode] = useState<Mode>('login');
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [touched, setTouched] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (touched) {
      if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
      if (mode === 'register' && form.username.trim().length < 3)
        e.username = 'At least 3 characters';
      if (form.password.length < 6) e.password = 'At least 6 characters';
      if (mode === 'register' && form.confirmation !== form.password)
        e.confirmation = 'Passwords do not match';
    }
    return e;
  }, [form, mode, touched]);

  const isValid =
    /^\S+@\S+\.\S+$/.test(form.email) &&
    form.password.length >= 6 &&
    (mode === 'login' || (form.username.trim().length >= 3 && form.confirmation === form.password));

  const switchMode = (next: Mode) => {
    setMode(next);
    setTouched(false);
    setSubmitError('');
  };

  const handleSubmit = async () => {
    setTouched(true);
    setSubmitError('');
    if (!isValid) return;

    setIsLoading(true);
    try {
      const user =
        mode === 'login'
          ? await login({ email: form.email, password: form.password })
          : await register({
              email: form.email,
              username: form.username,
              password: form.password,
            });

      queryClient.setQueryData(['auth', 'profile'], user);
      successMessage(mode === 'login' ? `Welcome back, ${user.username}` : `Account created — welcome, ${user.username}`);
      router.push('/datasets');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err?.response?.status === 409) {
        setSubmitError('An account with this email or username already exists');
      } else if (err?.response?.data?.message) {
        setSubmitError(
          Array.isArray(err.response.data.message)
            ? err.response.data.message[0]
            : err.response.data.message,
        );
      } else {
        setSubmitError('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-950 flex items-center justify-center px-4 py-10">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-secondary-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-orange-500/10 blur-[110px]" />

      {/* Grid texture */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]">
        <defs>
          <pattern id="auth-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0 L0 0 0 32" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#auth-grid)" />
      </svg>

      {/* Converging particle field */}
      {!reduceMotion && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full">
          {PARTICLES.map((p, i) => (
            <motion.line
              key={`line-${i}`}
              x1={p.x}
              y1={p.y}
              x2="50%"
              y2="50%"
              stroke="url(#line-gradient)"
              strokeWidth={1}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.25, 0] }}
              transition={{ duration: 4, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          <defs>
            <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2ef49b" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2ef49b" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={`dot-${i}`}
          className="pointer-events-none absolute rounded-full bg-primary-400/70"
          style={{ left: p.x, top: p.y, width: p.size * 2, height: p.size * 2 }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -10, 0], opacity: [0.4, 0.9, 0.4] }
          }
          transition={{ duration: 3 + p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Card */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-2xl"
      >
        <CornerMarks tone="light" />

        <div className="mb-7 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <FaFire className="text-2xl text-orange-500" />
          </div>
          <h1 className="font-jetbrains text-xl font-light tracking-tight text-white">
            Data<span className="text-orange-500">hot</span>
          </h1>
          <p className="mt-1 text-xs text-neutral-400">
            Version-controlled datasets. Real pipelines. No CSV emails.
          </p>
        </div>

        {/* Tab switch */}
        <div className="relative mb-6 grid grid-cols-2 rounded-lg border border-white/10 bg-white/5 p-1 text-sm">
          {(['login', 'register'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`relative z-10 rounded-md py-2 font-medium transition-colors ${
                mode === m ? 'text-black' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {mode === m && (
                <motion.span
                  layoutId="auth-tab-highlight"
                  className="absolute inset-0 -z-10 rounded-md bg-white"
                  transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
                />
              )}
              {m === 'login' ? 'Sign in' : 'Create account'}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {submitError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2"
            >
              <p className="text-xs text-red-300">{submitError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.form
            key={mode}
            initial={reduceMotion ? false : { opacity: 0, x: mode === 'login' ? -12 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={(e) => {
              e.preventDefault();
              void handleSubmit();
            }}
            className="flex flex-col gap-y-4"
          >
            <TextField
              label="Email"
              type="email"
              icon={<FaEnvelope />}
              value={form.email}
              onChange={(v) => setForm((p) => ({ ...p, email: v }))}
              error={errors.email}
            />

            {mode === 'register' && (
              <TextField
                label="Username"
                icon={<FaUser />}
                value={form.username}
                onChange={(v) => setForm((p) => ({ ...p, username: v }))}
                error={errors.username}
              />
            )}

            <PasswordField
              label="Password"
              value={form.password}
              onChange={(v) => setForm((p) => ({ ...p, password: v }))}
              error={errors.password}
            />

            {mode === 'register' && (
              <PasswordField
                label="Confirm password"
                value={form.confirmation}
                onChange={(v) => setForm((p) => ({ ...p, confirmation: v }))}
                error={errors.confirmation}
              />
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-x-2 rounded-lg bg-white py-2.5 text-sm font-medium text-black transition-transform hover:bg-neutral-200 active:scale-[0.99] disabled:opacity-60"
            >
              {isLoading ? (
                <OrbitProgress color="#000" size="small" style={{ height: 18 }} />
              ) : (
                <>
                  {mode === 'login' ? 'Sign in' : 'Create account'}
                  <FaArrowRight className="text-xs" />
                </>
              )}
            </button>
          </motion.form>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-x-2 border-t border-white/10 pt-4 text-[11px] text-neutral-500">
          <FaCheckCircle className="text-primary-400" />
          Parquet-backed storage · schema inference on every upload
        </div>
      </motion.div>

      {/* Decorative diamond node, half-hidden behind the card */}
      <div className="pointer-events-none absolute right-[18%] top-[22%] hidden lg:block">
        <Diamond filled pulse />
      </div>
    </div>
  );
}
