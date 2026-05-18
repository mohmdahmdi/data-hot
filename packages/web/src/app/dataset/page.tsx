import Link from '@/components/Link';
import React from 'react';

const Page = () => {
  return (
    <main className="container">
      <div>Hello Datasets</div>
      <Link href={'dataset/new-dataset'} disabled={false}>دیتاست جدید</Link>
    </main>
  );
};

export default Page;
