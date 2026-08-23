'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import {
  CreateFormPayload,
  DatasetForm,
  IncomingDataOverview,
  PublicForm,
  UpdateFormPayload,
} from '@/types/forms';

export async function getFormsByDataset(datasetId: string): Promise<DatasetForm[]> {
  const res = await axiosClient.get(`/form/dataset/${datasetId}`);
  return res.data;
}

export async function getForm(id: string): Promise<DatasetForm> {
  const res = await axiosClient.get(`/form/${id}`);
  return res.data;
}

export async function createForm(payload: CreateFormPayload): Promise<DatasetForm> {
  const res = await axiosClient.post('/form', payload);
  return res.data;
}

export async function updateForm(id: string, payload: UpdateFormPayload): Promise<DatasetForm> {
  const res = await axiosClient.patch(`/form/${id}`, payload);
  return res.data;
}

export async function deleteForm(id: string): Promise<void> {
  await axiosClient.delete(`/form/${id}`);
}

export async function getPublicForm(id: string): Promise<PublicForm> {
  const res = await axiosClient.get(`/form/public/${id}`);
  return res.data;
}

export async function submitPublicForm(
  id: string,
  values: Record<string, unknown>,
  channel?: string,
): Promise<{ contributionId: string; recordId: string }> {
  const res = await axiosClient.post(`/form/public/${id}/submit`, { values, channel });
  return res.data;
}

export async function getIncomingDataOverview(): Promise<IncomingDataOverview> {
  const res = await axiosClient.get('/contributions/gateway/overview');
  return res.data;
}
