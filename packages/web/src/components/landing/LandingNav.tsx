'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '@/hooks/useAuth';
import ThemeToggle from '@/components/topBar/ThemeToggle';

const LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '/blog', label: 'Journal' },
  { href: '#levels', label: 'Levels' },
];

export default function LandingNav() {
  const { isAuthenticated } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-x-2" onClick={() => setOpen(false)}>
          <span className="h-2.5 w-2.5 rotate-45 bg-foreground" />
          <span className="font-jetbrains text-sm font-medium tracking-tight">DataHot</span>
        </Link>

        <nav className="hidden items-center gap-x-8 text-xs text-foreground-muted md:flex">
          {LINKS.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-x-3">
          <ThemeToggle />
          {isAuthenticated ? (
            <Link
              href="/datasets"
              className="flex items-center gap-x-1.5 bg-foreground px-3.5 py-2 text-xs text-background transition-opacity hover:opacity-80"
            >
              Open app
              <FaArrowRight className="text-[10px]" />
            </Link>
          ) : (
            <>
              <Link
                href="/auth"
                className="hidden text-xs text-foreground-muted transition-colors hover:text-foreground sm:block"
              >
                Sign in
              </Link>
              <Link
                href="/auth"
                className="flex items-center gap-x-1.5 bg-foreground px-3.5 py-2 text-xs text-background transition-opacity hover:opacity-80"
              >
                Get started
                <FaArrowRight className="text-[10px]" />
              </Link>
            </>
          )}
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center text-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground-muted hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {!isAuthenticated && (
              <Link href="/auth" className="text-foreground" onClick={() => setOpen(false)}>
                Sign in
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
