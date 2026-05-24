// services/serverFetch.ts
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { API_URL } from './AxiosConfig';

export async function serverFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  if (!accessToken) {
    redirect('/auth');
  }

  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  headers.set('Cookie', `accessToken=${accessToken}`);

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      redirect('/auth');
    }
    const res = await fetch(`${API_URL}${url}`, {
      ...options,
      headers,
    });
    return res
  }

  return response;
}

export async function serverFetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await serverFetch(url, options);
  return response.json();
}
