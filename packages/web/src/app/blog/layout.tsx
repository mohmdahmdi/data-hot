import type { ReactNode } from 'react';

export const metadata = {
  title: 'Journal — DataHot',
  description: 'Product writing and notes from the DataHot registry.',
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
