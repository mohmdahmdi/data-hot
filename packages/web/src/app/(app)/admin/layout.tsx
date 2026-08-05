import { redirect } from 'next/navigation';
import services from '@/services/serverServices';

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await services.getServerProfile();

  if (user.role !== 'admin') {
    redirect('/datasets');
  }

  return <>{children}</>;
}
