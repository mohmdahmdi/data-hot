import SideBar from '@/components/sideBar/SideBar';
import TopBar from '@/components/topBar/TopBar';
import { BreadcrumbProvider } from '@/components/topBar/BreadcrumbContext';

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BreadcrumbProvider>
      <div className="flex min-h-screen">
        <SideBar />
        <main className="flex-1 min-h-screen bg-background">
          <TopBar />
          {children}
        </main>
      </div>
    </BreadcrumbProvider>
  );
}
