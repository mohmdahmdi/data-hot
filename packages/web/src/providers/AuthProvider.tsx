'use client';

import { createContext, ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getProfile, logout as logoutRequest } from '@/services/authService';
import { AuthUser } from '@/types/users';

type AuthContextValue = {
  user: AuthUser | null | undefined;
  isLoading: boolean;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  isLoading: true,
  isAuthenticated: false,
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: getProfile,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      queryClient.setQueryData(['auth', 'profile'], null);
      router.push('/auth');
    }
  };

  return (
    <AuthContext.Provider
      value={{ user: data ?? null, isLoading, isAuthenticated: !!data, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
