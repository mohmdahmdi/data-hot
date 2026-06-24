'use client';

import { CreateDatasetPayload } from '@/app/datasets/new-dataset/page';
import { axiosClient } from '@/lib/AxiosConfig';
import { CategoryRoot, License, Status, Visibility } from '@/types/datasets';
import { Username } from '@/types/users';

export async function getLicenses(): Promise<License[]> {
  const res = await axiosClient.get('/licenses');
  return res.data;
}

export async function getRootCategories(): Promise<CategoryRoot[]> {
  const res = await axiosClient.get('/categories/root');
  return res.data;
}

export async function getVisibilities(): Promise<Visibility[]> {
  const res = await axiosClient.get('/visibilities');
  return res.data;
}

export async function getUsernames(search?: string): Promise<Username[]> {
  const res = await axiosClient.get('/users/username', { params: { search } });
  return res.data;
}

export async function getStatus(): Promise<Status[]> {
  const res = await axiosClient.get('/status');
  return res.data;
}

export async function postDataset(body: CreateDatasetPayload): Promise<unknown> {
  const res = await axiosClient.post('/datasets', body);
  return res.data;
}
