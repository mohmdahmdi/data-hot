'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import { CategoryRoot, License, Visibility } from '@/types/datasets';

export async function getLicenses(): Promise<License[]> {
  const res = await axiosClient.get('/licenses');
  return res.data;
}

export async function getRootCategories(): Promise<CategoryRoot[]> {
  const res = await axiosClient.get('/categories/root');
  return res.data;
}

export async function getVisibilities(): Promise<Visibility[]> {
  const res = await axiosClient.get('/visibilities')
  return res.data
}