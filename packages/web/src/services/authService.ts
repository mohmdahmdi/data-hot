import { axiosClient } from '@/lib/AxiosConfig';
import { AuthUser } from '@/types/users';

export type LoginPayload = { email: string; password: string };
export type RegisterPayload = { email: string; username: string; password: string };

type RawAuthUser = { id: string; email: string; username: string; role: string };

export async function login(payload: LoginPayload): Promise<AuthUser> {
  const res = await axiosClient.post<{ user: RawAuthUser }>('/auth/login', payload);
  const u = res.data.user;
  return { id: u.id, email: u.email, username: u.username, role: u.role };
}

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const res = await axiosClient.post<{ user: RawAuthUser }>('/auth/register', payload);
  const u = res.data.user;
  return { id: u.id, email: u.email, username: u.username, role: u.role };
}

export async function logout(): Promise<void> {
  await axiosClient.post('/auth/logout');
}

export async function getProfile(): Promise<AuthUser> {
  const res = await axiosClient.get<{ userId: string; email: string; username: string; role: string }>(
    '/auth/profile',
  );
  const u = res.data;
  return { id: u.userId, email: u.email, username: u.username, role: u.role };
}
