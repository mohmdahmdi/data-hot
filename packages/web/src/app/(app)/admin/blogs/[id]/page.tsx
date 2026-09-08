'use client';

import { useParams } from 'next/navigation';
import { PageTitle } from '@/components/PageTitle';
import BlogEditor from '@/components/admin/blogs/BlogEditor';
import Skeleton from '@/components/Skeleton';
import { useAdminBlog } from '@/hooks/useBlogs';

export default function Page() {
  const params = useParams<{ id: string }>();
  const { AdminBlog, isLoadingAdminBlog } = useAdminBlog(params.id);

  return (
    <main className="page-container">
      <PageTitle
        title={AdminBlog?.title ?? 'Edit post'}
        subtitle={AdminBlog ? `/${AdminBlog.slug}` : 'Loading post'}
      />
      {isLoadingAdminBlog || !AdminBlog ? <Skeleton className="h-[70vh] w-full" /> : <BlogEditor post={AdminBlog} />}
    </main>
  );
}
