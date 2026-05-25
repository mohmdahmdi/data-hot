import { getLicensesData, getRootCategoriesData, getVisibilitiesData } from '@/data/mocks';
import { CategoryRoot, License, Visibility } from '@/types/datasets';

export async function getLicenses(): Promise<License[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getLicensesData), 500);
  });
}
export async function getRootCategories(): Promise<CategoryRoot[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getRootCategoriesData), 500);
  });
}
export async function getVisibilitiess(): Promise<Visibility[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getVisibilitiesData), 500);
  });
}
