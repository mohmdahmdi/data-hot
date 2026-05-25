import { getDatasetsData } from '@/data/mocks';
import { MyDatasets } from '@/types/datasets';

export async function getDatasets(): Promise<MyDatasets> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getDatasetsData), 500);
  });
}
