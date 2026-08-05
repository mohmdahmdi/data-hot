import { serverFetch, serverFetchJson } from '@/lib/fetchWrapper';
import { MyDatasets } from '@/types/datasets';
import { AuthUser } from '@/types/users';

export async function getDatasets(): Promise<MyDatasets> {
  const res = await serverFetch('/datasets/my-datasets', {
    cache: 'no-store',
  });
  return res.json();
}

export async function getServerProfile(): Promise<AuthUser> {
  const raw = await serverFetchJson<{ userId: string; email: string; username: string; role: string }>(
    '/auth/profile',
    { cache: 'no-store' },
  );
  return { id: raw.userId, email: raw.email, username: raw.username, role: raw.role };
}
