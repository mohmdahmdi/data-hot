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

    Promise.resolve(
      setTimeout(() => {
        setIsLoading(false);
      }),
    );
    // try {
    //   const response = await fetch(`${API_URL}/auth/register`, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     credentials: 'include',
    //     body: JSON.stringify({
    //       email: registerData.email,
    //       username: registerData.username,
    //       password: registerData.password,
    //     }),
    //   });

    //   if (response.ok) {
    //     router.push('/dataset');
    //   } else {
    //     const data = await response.json();
    //     setError(data.message || 'Invalid email or password');
    //   }
    // } catch (err) {
    //   setError('Something went wrong. Please try again.');
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <div className="h-screen grid grid-cols-2 w-full  items-center overflow-x-clip!">
      {/* sign up section */}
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
        <form className="space-y-5">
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
            onChange={(e) => setRegisterData((prev) => ({ ...prev, confirmation: e.target.value }))}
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
        </form>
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

      {/* login section */}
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
        <form className="space-y-5">
          <TextInput
            label="Email"
            onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
            value={registerData.email}
            dynamicLabel
            type="email"
          />
          <TextInput
            label="Password"
            onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
            value={registerData.password}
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
        </form>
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
        className={`${clsx('h-screen absolute w-1/2 bg-gradient-neutral top-0 shadow-e3 transition-all duration-700 flex flex-col items-center justify-center', isLogin ? '' : '-translate-x-full')}`}
      >
        <p className="text-4xl mb-3">
          Welcome to <span className="font-bold text-6xl">Datahot</span>
        </p>
        <p className="text-center text-neutral-200 ">
          Datahot is an open source platform for cenrteralization of entire world datasets and
          strong tool for gathering and managing the data.
        </p>
      </div>
      <div
        className={`${clsx('h-screen absolute w-1/2 bg-gradient-neutral top-0 shadow-e3 transition-all duration-700 flex flex-col items-center justify-center', isLogin ? 'translate-x-[200%]' : 'translate-x-full')}`}
      >
        <p className="text-4xl mb-3 flex items-end gap-x-2">
          <span className="-translate-y-1">Welcome to</span>
          <span className="font-bold text-6xl flex items-end">
            Datahot <FaFire className="-translate-y-1" />
          </span>
        </p>
        <p className=" text-center text-neutral-200 px-2">
          Datahot is an open source platform for cenrteralization of entire world datasets and
          strong tool for gathering and managing the data.
        </p>
      </div>
    </div>
  );
}
