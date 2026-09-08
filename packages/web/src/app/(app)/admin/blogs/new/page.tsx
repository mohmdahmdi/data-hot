'use client';

import { PageTitle } from '@/components/PageTitle';
import BlogEditor from '@/components/admin/blogs/BlogEditor';

export default function Page() {
  return (
    <main className="page-container">
      <PageTitle title="New post" subtitle="Draft in markdown. Feature it to pin on the landing page." />
      <BlogEditor />
    </main>
  );
}
