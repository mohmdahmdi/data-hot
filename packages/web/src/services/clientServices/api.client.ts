'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import {
  ApiDataset,
  CategoryRoot,
  CreateDatasetPayload,
  DatasetFilters,
  DatasetPreview,
  License,
  MyDatasets,
  Status,
  Visibility,
} from '@/types/datasets';
import { UserKpis, Username } from '@/types/users';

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

export async function getDatasets(filters?: DatasetFilters): Promise<ApiDataset[]> {
  const res = await axiosClient.get('/datasets', { params: filters });
  return res.data;
}

export async function getDataset(id: string): Promise<ApiDataset> {
  const res = await axiosClient.get(`/datasets/${id}`);
  return res.data.data;
}

export async function getMyDatasets(): Promise<MyDatasets> {
  const res = await axiosClient.get('/datasets/my-datasets');
  return res.data;
}

export async function getDatasetPreview(id: string, limit = 50): Promise<DatasetPreview> {
  const res = await axiosClient.get(`/datasets/${id}/preview`, { params: { limit } });
  return res.data;
}

export async function createDatasetVersion(
  id: string,
  file: File,
  changelog: string | undefined,
  onUploadProgress?: (percent: number) => void,
): Promise<unknown> {
  const formData = new FormData();
  formData.append('file', file);
  if (changelog) formData.append('changelog', changelog);

  const res = await axiosClient.post(`/datasets/${id}/versions`, formData, {
    headers: { 'Content-Type': undefined },
    onUploadProgress: (evt) => {
      if (onUploadProgress && evt.total) {
        onUploadProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    },
  });
  return res.data;
}

export async function getDatasetDownloadUrl(
  id: string,
): Promise<{ url: string; versionNumber: string }> {
  const res = await axiosClient.get(`/datasets/${id}/download`);
  return res.data;
}

export async function getMyKpis(): Promise<UserKpis> {
  const res = await axiosClient.get('/users/kpis');
  return res.data;
}
