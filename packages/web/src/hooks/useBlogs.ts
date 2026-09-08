import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useApi } from '@/hooks/useApi';
import * as blogService from '@/services/clientServices/blog.client';
import { AdminBlogFilters, BlogPayload } from '@/types/blog';
import { errorMessage, successMessage } from '@/utils/toasts';

function extractErrorMessage(error: unknown, fallback: string): string {
  const err = error as { response?: { data?: { message?: string | string[] } }; message?: string };
  const message = err?.response?.data?.message ?? err?.message ?? fallback;
  return Array.isArray(message) ? message[0] : message;
}

export function usePublishedBlogs(params?: { featured?: boolean; limit?: number }) {
  return useApi(
    ['PublishedBlogs', params],
    () => blogService.getPublishedBlogs(params),
    'PublishedBlogs',
  );
}

export function usePublishedBlog(slug: string) {
  return useApi(['PublishedBlog', slug], () => blogService.getPublishedBlog(slug), 'PublishedBlog', {
    enabled: Boolean(slug),
  });
}

export function useAdminBlogs(filters?: AdminBlogFilters) {
  return useApi(['AdminBlogs', filters], () => blogService.getAdminBlogs(filters), 'AdminBlogs');
}

export function useAdminBlog(id: string) {
  return useApi(['AdminBlog', id], () => blogService.getAdminBlog(id), 'AdminBlog', {
    enabled: Boolean(id),
  });
}

export function useCreateAdminBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: BlogPayload) => blogService.createAdminBlog(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['PublishedBlogs'] });
      successMessage('Post saved');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to save post')),
  });
}

export function useUpdateAdminBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<BlogPayload> }) =>
      blogService.updateAdminBlog(id, payload),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: ['AdminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['AdminBlog', vars.id] });
      queryClient.invalidateQueries({ queryKey: ['PublishedBlogs'] });
      successMessage('Post updated');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to update post')),
  });
}

export function useDeleteAdminBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => blogService.deleteAdminBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['AdminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['PublishedBlogs'] });
      successMessage('Post deleted');
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to delete post')),
  });
}

export function useUploadBlogCover() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) => blogService.uploadBlogCover(id, file),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: ['AdminBlog', vars.id] });
      queryClient.invalidateQueries({ queryKey: ['AdminBlogs'] });
      queryClient.invalidateQueries({ queryKey: ['PublishedBlogs'] });
    },
    onError: (error) => errorMessage(extractErrorMessage(error, 'Failed to upload cover')),
  });
}
