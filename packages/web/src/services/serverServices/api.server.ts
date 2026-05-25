import { serverFetch } from '@/lib/fetchWrapper';
import { MyDatasets } from '@/types/datasets';

export async function getDatasets(): Promise<MyDatasets> {
  const res = await serverFetch('/datasets/my-datasets', {
    cache: 'no-store',
  });
  return res.json();
}
