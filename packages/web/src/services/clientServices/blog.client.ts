'use client';

import { axiosClient } from '@/lib/AxiosConfig';
import { AdminBlogFilters, BlogListResponse, BlogPayload, BlogPost } from '@/types/blog';

export async function getPublishedBlogs(params?: {
  featured?: boolean;
  limit?: number;
  search?: string;
}): Promise<BlogListResponse> {
  const res = await axiosClient.get('/blogs', { params });
  return res.data;
}

export async function getPublishedBlog(slug: string): Promise<BlogPost> {
  const res = await axiosClient.get(`/blogs/${slug}`);
  return res.data;
}

export async function getAdminBlogs(filters?: AdminBlogFilters): Promise<BlogListResponse> {
  const res = await axiosClient.get('/admin/blogs', { params: filters });
  return res.data;
}

export async function getAdminBlog(id: string): Promise<BlogPost> {
  const res = await axiosClient.get(`/admin/blogs/${id}`);
  return res.data;
}

export async function createAdminBlog(payload: BlogPayload): Promise<BlogPost> {
  const res = await axiosClient.post('/admin/blogs', payload);
  return res.data.data ?? res.data;
}

export async function updateAdminBlog(id: string, payload: Partial<BlogPayload>): Promise<BlogPost> {
  const res = await axiosClient.patch(`/admin/blogs/${id}`, payload);
  return res.data;
}

export async function deleteAdminBlog(id: string): Promise<void> {
  await axiosClient.delete(`/admin/blogs/${id}`);
}

export async function uploadBlogCover(id: string, file: File): Promise<BlogPost> {
  const form = new FormData();
  form.append('file', file);
  const res = await axiosClient.post(`/admin/blogs/${id}/cover`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}
