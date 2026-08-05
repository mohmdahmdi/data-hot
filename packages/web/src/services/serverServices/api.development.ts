import { getDatasetsData } from '@/data/mocks';
import { MyDatasets } from '@/types/datasets';
import { AuthUser } from '@/types/users';

export async function getDatasets(): Promise<MyDatasets> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getDatasetsData), 500);
  });
}

export async function getServerProfile(): Promise<AuthUser> {
  return new Promise((resolve) => {
    setTimeout(
      () => resolve({ id: 'mock-user-id', email: 'mock@datahot.dev', username: 'mohamad', role: 'user' }),
      200,
    );
  });
}
