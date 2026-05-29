import {
  getLicensesData,
  getRootCategoriesData,
  getStatusData,
  getUsernamesData,
  getVisibilitiesData,
} from '@/data/mocks';
import { CategoryRoot, License, Status, Visibility } from '@/types/datasets';
import { Username } from '@/types/users';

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

export async function getUsernames(): Promise<Username[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getUsernamesData), 500);
  });
}

export async function getStatus(): Promise<Status[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getStatusData), 500);
  });
}
