'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import {
  AdminOverview,
  AdminUpdateUserPayload,
  AdminUser,
  AdminUserFilters,
  AdminUsersResponse,
  AdminCategory,
  AllowedInputTypeEntry,
  AuditLogFilters,
  AuditLogResponse,
  CreateCategoryPayload,
  StorageStats,
  UpdateCategoryPayload,
} from '@/types/admin';
import { ApiDataset } from '@/types/datasets';

export async function getAdminOverview(): Promise<AdminOverview> {
  const res = await axiosClient.get('/admin/overview');
  return res.data;
}

export async function getStorageStats(): Promise<StorageStats> {
  const res = await axiosClient.get('/admin/storage-stats');
  return res.data;
}

export async function getAllowedInputTypes(): Promise<AllowedInputTypeEntry[]> {
  const res = await axiosClient.get('/admin/allowed-input-types');
  return res.data;
}

export async function getAuditLog(filters?: AuditLogFilters): Promise<AuditLogResponse> {
  const res = await axiosClient.get('/admin/audit-log', { params: filters });
  return res.data;
}

export async function getAdminUsers(filters?: AdminUserFilters): Promise<AdminUsersResponse> {
  const res = await axiosClient.get('/users', { params: filters });
  return res.data;
}

export async function getAdminUser(id: string): Promise<AdminUser> {
  const res = await axiosClient.get(`/users/${id}`);
  return res.data;
}

export async function updateAdminUser(
  id: string,
  payload: AdminUpdateUserPayload,
): Promise<AdminUser> {
  const res = await axiosClient.patch(`/users/${id}`, payload);
  return res.data;
}

export async function deleteAdminUser(id: string): Promise<void> {
  await axiosClient.delete(`/users/${id}`);
}

export async function publishDataset(id: string): Promise<ApiDataset> {
  const res = await axiosClient.post(`/datasets/${id}/publish`);
  return res.data.data;
}

export async function archiveDataset(id: string): Promise<ApiDataset> {
  const res = await axiosClient.post(`/datasets/${id}/archive`);
  return res.data.data;
}

export async function deleteDataset(id: string): Promise<void> {
  await axiosClient.delete(`/datasets/${id}`);
}

export async function getAllCategories(): Promise<AdminCategory[]> {
  const res = await axiosClient.get('/categories');
  return res.data;
}

export async function createCategory(payload: CreateCategoryPayload): Promise<AdminCategory> {
  const res = await axiosClient.post('/categories', payload);
  return res.data;
}

export async function updateCategory(
  id: number,
  payload: UpdateCategoryPayload,
): Promise<AdminCategory> {
  const res = await axiosClient.patch(`/categories/${id}`, payload);
  return res.data;
}

export async function deleteCategory(id: number): Promise<void> {
  await axiosClient.delete(`/categories/${id}`);
}
