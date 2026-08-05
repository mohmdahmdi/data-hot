import { PageTitle } from '@/components/PageTitle';
import CategoriesManager from '@/components/admin/categories/CategoriesManager';

const Page = () => {
  return (
    <main className="page-container">
      <PageTitle title="Categories" subtitle="Organize the dataset category tree" />
      <CategoriesManager />
    </main>
  );
};

export default Page;
