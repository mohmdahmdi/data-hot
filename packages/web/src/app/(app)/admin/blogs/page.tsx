'use client';

import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { PageTitle } from '@/components/PageTitle';
import Button from '@/components/Button';
import { SingleSelect } from '@/components/SingleSelect';
import TextInput from '@/components/TextInput';
import BlogsTable from '@/components/admin/blogs/BlogsTable';
import { useAdminBlogs } from '@/hooks/useBlogs';
import { AdminBlogFilters, BlogStatus } from '@/types/blog';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];

export default function Page() {
  const [filters, setFilters] = useState<AdminBlogFilters>({ limit: 50, offset: 0 });
  const { AdminBlogs, isLoadingAdminBlogs } = useAdminBlogs(filters);

  return (
    <main className="page-container">
      <PageTitle
        title="Blog"
        subtitle={
          isLoadingAdminBlogs
            ? 'Write and feature posts on the landing page'
            : `Write and feature posts · ${AdminBlogs?.total ?? 0} total`
        }
      >
        <Button onClick={() => {}} href="/admin/blogs/new">
          <FaPlus />
          New post
        </Button>
      </PageTitle>

      <section className="mb-4 flex items-end gap-x-3">
        <TextInput
          label="Search"
          value={filters.search ?? ''}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value || undefined }))}
          placeholder="Search title or slug..."
        />
        <SingleSelect
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status ?? ''}
          onChange={(value) =>
            setFilters((prev) => ({
              ...prev,
              status: (value || undefined) as BlogStatus | undefined,
            }))
          }
        />
      </section>

      <BlogsTable posts={AdminBlogs?.data ?? []} isLoading={isLoadingAdminBlogs} />
    </main>
  );
}
