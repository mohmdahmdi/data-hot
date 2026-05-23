'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { API_URL } from '@/lib/AxiosConfig';
import clsx from 'clsx';
import { FaFire } from 'react-icons/fa';
import TextInput from '../../components/TextInput';
import Button from '@/components/Button';
import { OrbitProgress } from 'react-loading-indicators';

type RegisterState = {
  email: string | null;
  username: string | null;
  password: string | null;
  confirmation: string | null;
};

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [registerData, setRegisterData] = useState<RegisterState>({
    email: null,
    username: null,
    password: null,
    confirmation: null,
  });
  const [loginData, setLoginData] = useState<Omit<RegisterState, 'username' | 'confirmation'>>({
    email: null,
    password: null,
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitLogin = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: loginData.email, password: loginData.password }),
      });

      if (response.ok) {
        router.push('/dataset');
      } else {
        const data = await response.json();
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitRegister = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: registerData.email,
          username: registerData.username,
          password: registerData.password,
        }),
      });

      if (response.ok) {
        router.push('/dataset');
      } else {
        const data = await response.json();
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden">
      <div className="grid grid-cols-2 w-full h-full items-center relative">
        <div className="col-span-1 bg-neutral-800/20 rounded-lg shadow-lg p-8 h-fit mx-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">Sign up</h1>
            <p className="text-neutral-300 mt-2">create an account in datahot</p>
          </div>
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded-lg">
              <p className="text-red-500 text-sm text-center">{error}</p>
            </div>
          )}
          <div className="space-y-5">
            <TextInput
              label="Email"
              onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
              value={registerData.email}
              dynamicLabel
              type="email"
            />
            <TextInput
              label="Username"
              onChange={(e) => setRegisterData((prev) => ({ ...prev, username: e.target.value }))}
              value={registerData.username}
              dynamicLabel
            />
            <TextInput
              label="Password"
              onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
              value={registerData.password}
              dynamicLabel
              type={'password'}
            />
            <TextInput
              label="Confirm password"
              onChange={(e) =>
                setRegisterData((prev) => ({ ...prev, confirmation: e.target.value }))
              }
              value={registerData.confirmation}
              dynamicLabel
              type={'password'}
            />
            <Button
              onClick={handleSubmitRegister}
              disabled={isLoading}
              className="w-full py-2 font-medium rounded-lg transition-all duration-200 focus:outline-none"
            >
              {isLoading ? 'registering...' : 'register'}
            </Button>
          </div>
          <p className="text-center text-sm text-neutral-300 mt-6">
            have an account?{' '}
            <button
              className="text-primary-400 hover:text-primary-300 cursor-pointer"
              onClick={() => {
                setIsLogin((prev) => !prev);
              }}
            >
              Sign in
            </button>
          </p>
        </div>

        <div className="col-span-1 bg-neutral-800/30 rounded-lg shadow-lg p-8 h-fit mx-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
            <p className="text-neutral-400 mt-2">Sign in to your account</p>
          </div>
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded-lg">
              <p className="text-red-500 text-sm text-center">{error}</p>
            </div>
          )}
          <div className="space-y-5">
            <TextInput
              label="Email"
              onChange={(e) => setLoginData((prev) => ({ ...prev, email: e.target.value }))}
              value={loginData.email}
              dynamicLabel
              type="email"
            />
            <TextInput
              label="Password"
              onChange={(e) => setLoginData((prev) => ({ ...prev, password: e.target.value }))}
              value={loginData.password}
              dynamicLabel
              type={'password'}
            />
            <Button
              onClick={handleSubmitLogin}
              disabled={isLoading}
              className="w-full py-2 font-medium rounded-lg transition-all duration-200 focus:outline-none"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </div>
          <p className="text-center text-sm text-neutral-400 mt-6">
            Dont have an account?{' '}
            <button
              className="text-primary-400 hover:text-primary-300 cursor-pointer"
              onClick={() => {
                setIsLogin((prev) => !prev);
              }}
            >
              Sign up
            </button>
          </p>
        </div>

        {/* spanning div */}
        <div
          className={`${clsx(
            'absolute top-0 w-1/2 h-full bg-gradient-neutral shadow-e3 flex flex-col items-center justify-center transition-all duration-700',
            !isLogin ? 'left-0' : '-left-full',
          )}`}
        >
          <div className="text-center px-8">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-4">
                <FaFire className="text-5xl text-orange-500" />
              </div>
              <h2 className="text-4xl font-bold mb-2">
                Welcome Back to <span className="text-orange-500">Datahot</span>
              </h2>
            </div>

            <p className="text-neutral-200 text-lg mb-6">
              Continue where you left off and unlock the full potential of your data.
            </p>

            <div className="space-y-3 text-left max-w-sm mx-auto">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Access your saved datasets & insights</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Sync your workflow across devices</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Collaborate with your team in real-time</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-sm text-neutral-400">
                <span className="text-orange-500 font-semibold">
                  🔥 {Math.floor(0.5 * 500) + 100} active sessions
                </span>{' '}
                {"— You're not alone!"}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`${clsx(
            'absolute top-0 w-1/2 h-full bg-gradient-neutral shadow-e3 flex flex-col items-center justify-center transition-all duration-700',
            isLogin ? 'right-0' : '-right-full',
          )}`}
        >
          <div className="text-center px-8">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-4">
                <FaFire className="text-5xl text-orange-500" />
              </div>
              <h2 className="text-4xl font-bold mb-2">
                Ready to <span className="text-orange-500">Ignite</span> Your Data Journey?
              </h2>
            </div>

            <p className="text-neutral-200 text-lg mb-6">
              Join thousands of data enthusiasts who are already transforming raw data into powerful
              insights.
            </p>

            <div className="space-y-3 text-left max-w-sm mx-auto">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Access 10,000+ curated datasets</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Real-time data synchronization</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
                <p className="text-neutral-300">Advanced analytics & visualization tools</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-sm text-neutral-400">
                <span className="text-orange-500 font-semibold">✨ New update:</span> AI-powered
                data cleaning now available!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
