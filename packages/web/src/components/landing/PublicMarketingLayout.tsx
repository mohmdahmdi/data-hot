import type { ReactNode } from 'react';
import Link from 'next/link';
import LandingNav from '@/components/landing/LandingNav';

export default function PublicMarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNav />
      {children}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
          <Link href="/" className="flex items-center gap-x-2">
            <span className="h-2 w-2 rotate-45 bg-foreground" />
            <span className="font-jetbrains text-xs tracking-tight">DataHot</span>
          </Link>
          <div className="flex gap-x-6 text-xs text-foreground-muted">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <Link href="/blog" className="hover:text-foreground">
              Journal
            </Link>
            <Link href="/auth" className="hover:text-foreground">
              Sign in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
